import { Controller, Get, Post, Put, Body, Param, UseGuards, Request } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api/orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async create(@Body() createOrderDto: any, @Request() req) {
    try {
      const order = await this.ordersService.create(req.user, createOrderDto);
      return {
        success: true,
        data: order,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateOrderDto: any, @Request() req) {
    try {
      const order = await this.ordersService.update(id, req.user, updateOrderDto);
      return {
        success: true,
        data: order,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req) {
    try {
      const order = await this.ordersService.findOne(id, req.user);
      return {
        success: true,
        data: order,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  @Get(':id/status')
  async getStatus(@Param('id') id: string, @Request() req) {
    try {
      const status = await this.ordersService.getStatus(id, req.user);
      return {
        success: true,
        data: status,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  @Get(':id/result')
  async getResult(@Param('id') id: string, @Request() req) {
    try {
      const result = await this.ordersService.getResult(id, req.user);
      return {
        success: true,
        data: result,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  @Post(':id/pay')
  async createPayment(@Param('id') id: string, @Body() paymentDto: any, @Request() req) {
    try {
      const payment = await this.ordersService.createPayment(id, req.user, paymentDto.promoCode);
      return {
        success: true,
        data: payment,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  @Post(':id/generate')
  async triggerGeneration(@Param('id') id: string, @Request() req) {
    try {
      const job = await this.ordersService.triggerGeneration(id, req.user);
      return {
        success: true,
        data: { jobId: job.id },
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }
}
