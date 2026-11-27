import { Controller, Get, Patch, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Public } from '../../common/guards/jwt-auth.guard';
import { Roles, PlatformOnly } from '../../common/guards/rbac.guard';
import { SiteContentService } from './site-content.service';

@ApiTags('site-content')
@Controller('site-content')
export class SiteContentController {
  constructor(private svc: SiteContentService) {}

  @Get('contact/public')
  @Public()
  @ApiOperation({ summary: 'Public Talk to us section content' })
  publicContact() {
    return this.svc.getContact();
  }

  @Get('contact')
  @Roles('super_admin')
  @PlatformOnly()
  adminContact() {
    return this.svc.getContact();
  }

  @Patch('contact')
  @Roles('super_admin')
  @PlatformOnly()
  updateContact(@Body() dto: any) {
    return this.svc.updateContact(dto);
  }
}
