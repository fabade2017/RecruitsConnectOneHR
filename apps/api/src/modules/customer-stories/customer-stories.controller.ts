import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Public } from '../../common/guards/jwt-auth.guard';
import { Roles, PlatformOnly } from '../../common/guards/rbac.guard';
import { CustomerStoriesService } from './customer-stories.service';

@ApiTags('customer-stories')
@Controller('customer-stories')
export class CustomerStoriesController {
  constructor(private svc: CustomerStoriesService) {}

  @Get('public')
  @Public()
  @ApiOperation({ summary: 'Public customer stories that are currently visible' })
  publicList() {
    return this.svc.publicList();
  }

  @Get()
  @Roles('super_admin')
  @PlatformOnly()
  adminList() {
    return this.svc.adminList();
  }

  @Patch('settings/visibility')
  @Roles('super_admin')
  @PlatformOnly()
  setVisibility(@Body() dto: any) {
    return this.svc.setVisibleSetting(dto.visible === true || dto.visible === 'true' || dto.visible === 1 || dto.visible === '1');
  }

  @Post()
  @Roles('super_admin')
  @PlatformOnly()
  create(@Body() dto: any) {
    return this.svc.create(dto);
  }

  @Patch(':id')
  @Roles('super_admin')
  @PlatformOnly()
  update(@Param('id') id: string, @Body() dto: any) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  @Roles('super_admin')
  @PlatformOnly()
  remove(@Param('id') id: string) {
    return this.svc.remove(id);
  }
}
