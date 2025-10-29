import { Controller, Get, Param } from '@nestjs/common';
import { TemplatesService } from './templates.service';

@Controller('api/templates')
export class TemplatesController {
  constructor(private readonly templatesService: TemplatesService) {}

  @Get()
  async findAll() {
    try {
      const templates = await this.templatesService.findAll();
      return {
        success: true,
        data: templates,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const template = await this.templatesService.findOne(id);
      return {
        success: true,
        data: template,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }
}
