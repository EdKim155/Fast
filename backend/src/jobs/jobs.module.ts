import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VideoGenerationProcessor } from './video-generation.processor';
import { GenerationJob } from '../entities/generation-job.entity';
import { OrdersModule } from '../orders/orders.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([GenerationJob]),
    BullModule.registerQueue({
      name: 'video-generation',
    }),
    OrdersModule,
  ],
  providers: [VideoGenerationProcessor],
})
export class JobsModule {}
