import { Controller, Get, Query } from '@nestjs/common';
import { SearchQueryDto } from '../leia/dto/leia.dto';
import { SearchService } from '../leia/search.service';

@Controller({ path: 'search', version: '1' })
export class UnifiedSearchController {
  constructor(private readonly search: SearchService) {}
  @Get()
  query(@Query() query: SearchQueryDto) {
    return this.search.search(query);
  }
}
