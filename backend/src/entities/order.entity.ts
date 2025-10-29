import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { Template } from './template.entity';
import { GenerationJob } from './generation-job.entity';

export enum OrderStatus {
  DRAFT = 'draft',
  PAID = 'paid',
  RENDERING = 'rendering',
  DONE = 'done',
  FAILED = 'failed',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.orders, { nullable: false })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @Column({ type: 'bigint' })
  telegramUserId: number;

  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.DRAFT,
  })
  status: OrderStatus;

  @ManyToOne(() => Template, { nullable: false })
  @JoinColumn({ name: 'templateId' })
  template: Template;

  @Column()
  templateId: string;

  @Column({ type: 'jsonb' })
  answers: {
    recipientName: string;
    age?: number;
    hobbies?: string[];
    praise?: string;
    fromName: string;
    fromRelation?: string;
    deliveryDate?: string;
  };

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ default: 'RUB' })
  currency: string;

  @Column({ nullable: true })
  promoCode: string;

  @Column({ nullable: true })
  resultUrl: string;

  @Column({ nullable: true })
  resultThumbnail: string;

  @Column({ nullable: true })
  paymentId: string;

  @OneToMany(() => GenerationJob, (job) => job.order)
  generationJobs: GenerationJob[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
