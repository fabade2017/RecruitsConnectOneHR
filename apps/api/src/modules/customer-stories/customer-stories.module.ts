import { Module } from '@nestjs/common';
import { PrismaModule } from '../../prisma/prisma.module';
import { CustomerStoriesController } from './customer-stories.controller';
import { CustomerStoriesService } from './customer-stories.service';

@Module({
  imports: [PrismaModule],
  controllers: [CustomerStoriesController],
  providers: [CustomerStoriesService],
  exports: [CustomerStoriesService],
})
export class CustomerStoriesModule {}
