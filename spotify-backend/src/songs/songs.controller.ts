import {
  Controller,
  Get,
  Query,
  Delete,
  Param,
  Post,
  Put,
  Body,
} from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';
import { Roles } from '../auth/roles.decorator';
import { Public } from '../auth/public.decorator';

@Controller('songs')
export class SongsController {
  constructor(private readonly songsService: SongsService) {}

  // =========================
  // GET /songs
  // PÚBLICO (para frontend sin login)
  // =========================
  @Public()
  @Get()
  async findAll(
    @Query('artist') artist?: string,
    @Query('title') title?: string,
  ) {
    return this.songsService.findAll(artist, title);
  }

  // =========================
  // POST /songs
  // SOLO ADMIN
  // =========================
  @Roles('ADMIN')
  @Post()
  async create(@Body() createSongDto: CreateSongDto) {
    return this.songsService.create(createSongDto);
  }

  // =========================
  // PUT /songs/:id
  // SOLO ADMIN
  // =========================
  @Roles('ADMIN')
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateSongDto: UpdateSongDto,
  ) {
    return this.songsService.update(id, updateSongDto);
  }

  // =========================
  // DELETE /songs/:id
  // Baja lógica – SOLO ADMIN
  // =========================
  @Roles('ADMIN')
  @Delete(':id')
  async softDelete(@Param('id') id: string) {
    return this.songsService.softDelete(id);
  }
}
