import { Process, Processor } from '@nestjs/bull';
import type { Job } from 'bull';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GenerationJob, JobStatus } from '../entities/generation-job.entity';
import { OrdersService } from '../orders/orders.service';

@Processor('video-generation')
export class VideoGenerationProcessor {
  constructor(
    @InjectRepository(GenerationJob)
    private readonly jobRepository: Repository<GenerationJob>,
    private readonly ordersService: OrdersService,
  ) {}

  @Process('generate-video')
  async handleVideoGeneration(job: Job) {
    const { jobId, orderId, templateId, answers } = job.data;

    const generationJob = await this.jobRepository.findOne({ where: { id: jobId } });
    if (!generationJob) {
      throw new Error('Generation job not found');
    }

    try {
      generationJob.status = JobStatus.PROCESSING;
      generationJob.startedAt = new Date();
      await this.jobRepository.save(generationJob);

      await new Promise((resolve) => setTimeout(resolve, 5000));

      const mockVideoUrl = `https://example.com/videos/${orderId}.mp4`;
      const mockThumbnail = `https://example.com/thumbnails/${orderId}.jpg`;

      await this.ordersService.updateResult(orderId, mockVideoUrl, mockThumbnail);

      generationJob.status = JobStatus.COMPLETED;
      generationJob.finishedAt = new Date();
      await this.jobRepository.save(generationJob);

      console.log(`Video generation completed for order ${orderId}`);
    } catch (error) {
      generationJob.status = JobStatus.FAILED;
      generationJob.logs = { error: error.message };
      generationJob.retries += 1;
      await this.jobRepository.save(generationJob);

      if (generationJob.retries < 3) {
        throw error;
      }
    }
  }
}
