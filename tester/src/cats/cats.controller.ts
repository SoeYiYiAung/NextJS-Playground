import { Body, Controller, Get, Post, Query, Redirect } from '@nestjs/common';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';

@Controller('cats')
export class CatsController {
  constructor(private catService: CatsService) {}

  @Post()
  // @HttpCode(204)
  // @Header('Cache-Control', 'no-store')
  create(@Body() createCatDto: CreateCatDto) {
    this.catService.create(createCatDto);
  }

  // @Get()
  // @Get('*') => this route be return for all call route
  // @Get('all') => for route http://localhost:3000/cats/all
  // findAll(): string {
  //     return 'This action returns all cats';
  // }

  @Get()
  async findAll(@Query('age') age: number, @Query('breed') breed: string) {
    return `This action returns all cats filtered by age: ${age} and breed: ${breed}`;
  }

  @Get('docs')
  @Redirect('https://docs.nestjs.com', 302)
  getDocs() {
    console.log('hello');
  }

  //   @Get(':id')
  //   findOne(@Param() params: any): string {
  //     console.log(params.id);
  //     return `This action returns a #${params.id} cat`;
  //   }
}
