import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';
import { Order, OrderStatus } from '../entities/order.entity';
import { GenerationJob, JobStatus, JobProvider } from '../entities/generation-job.entity';
import { User } from '../entities/user.entity';
import { TemplatesService } from '../templates/templates.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(GenerationJob)
    private readonly jobRepository: Repository<GenerationJob>,
    private readonly templatesService: TemplatesService,
    @InjectQueue('video-generation')
    private readonly videoQueue: Queue,
  ) {}

  async create(user: User, createOrderDto: any): Promise<Order> {
    const template = await this.templatesService.findOne(createOrderDto.templateId);
    
    const order = this.orderRepository.create({
      userId: user.id,
      telegramUserId: user.telegramId,
      templateId: template.id,
      answers: createOrderDto.answers,
      price: template.price,
      currency: 'RUB',
      status: OrderStatus.DRAFT,
    });

    return this.orderRepository.save(order);
  }

  async update(id: string, user: User, updateOrderDto: any): Promise<Order> {
    const order = await this.findOne(id, user);
    
    Object.assign(order, updateOrderDto);
    return this.orderRepository.save(order);
  }

  async findOne(id: string, user: User): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: ['template', 'generationJobs'],
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.userId !== user.id) {
      throw new ForbiddenException('Access denied');
    }

    return order;
  }

  async getStatus(id: string, user: User) {
    const order = await this.findOne(id, user);
    
    return {
      status: order.status,
      progress: order.status === OrderStatus.RENDERING ? 50 : order.status === OrderStatus.DONE ? 100 : 0,
    };
  }

  async getResult(id: string, user: User) {
    const order = await this.findOne(id, user);

    if (order.status !== OrderStatus.DONE) {
      throw new ForbiddenException('Video is not ready yet');
    }

    return {
      url: order.resultUrl,
      thumbnail: order.resultThumbnail,
    };
  }

  async createPayment(id: string, user: User, promoCode?: string) {
    const order = await this.findOne(id, user);

    const invoiceId = `INV-${Date.now()}-${order.id}`;
    const paymentUrl = `https://example.com/payment/${invoiceId}`;

    return {
      invoiceId,
      orderId: order.id,
      amount: parseFloat(order.price.toString()),
      currency: order.currency,
      paymentUrl,
    };
  }

  async triggerGeneration(id: string, user: User): Promise<GenerationJob> {
    const order = await this.findOne(id, user);

    if (order.status !== OrderStatus.PAID) {
      throw new ForbiddenException('Order must be paid first');
    }

    const job = this.jobRepository.create({
      orderId: order.id,
      provider: JobProvider.EXTERNAL,
      status: JobStatus.PENDING,
      retries: 0,
    });

    await this.jobRepository.save(job);

    order.status = OrderStatus.RENDERING;
    await this.orderRepository.save(order);

    await this.videoQueue.add('generate-video', {
      jobId: job.id,
      orderId: order.id,
      templateId: order.templateId,
      answers: order.answers,
    });

    return job;
  }

  async markAsPaid(orderId: string): Promise<Order> {
    const order = await this.orderRepository.findOne({ where: { id: orderId } });
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    order.status = OrderStatus.PAID;
    return this.orderRepository.save(order);
  }

  async updateResult(orderId: string, resultUrl: string, thumbnail?: string): Promise<Order> {
    const order = await this.orderRepository.findOne({ where: { id: orderId } });
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    order.status = OrderStatus.DONE;
    order.resultUrl = resultUrl;
    if (thumbnail) {
      order.resultThumbnail = thumbnail;
    }
    
    return this.orderRepository.save(order);
  }
}
