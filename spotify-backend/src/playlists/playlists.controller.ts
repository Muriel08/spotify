import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { PlaylistsService } from './playlists.service';
import { CreatePlaylistDto } from './dto/create-playlist.dto';

@Controller('playlists')
export class PlaylistsController {
  constructor(
    private readonly playlistsService: PlaylistsService,
  ) {}

  // =========================
  // USER ID TEMPORAL (SIN AUTH)
  // =========================
  private readonly TEMP_USER_ID =
    '000000000000000000000001';

  // =========================
  // CREATE PLAYLIST
  // =========================
  @Post()
  create(@Body() dto: CreatePlaylistDto) {
    return this.playlistsService.create(
      dto.name,
      this.TEMP_USER_ID,
    );
  }

  // =========================
  // GET PLAYLISTS
  // =========================
  @Get()
  findPlaylists() {
    return this.playlistsService.findUserPlaylists(
      this.TEMP_USER_ID,
    );
  }

  // =========================
  // ADD SONG TO PLAYLIST
  // =========================
  @Post(':id/songs/:songId')
  addSong(
    @Param('id') playlistId: string,
    @Param('songId') songId: string,
  ) {
    return this.playlistsService.addSong(
      playlistId,
      songId,
      this.TEMP_USER_ID,
    );
  }

  // =========================
  // REMOVE SONG
  // =========================
  @Delete(':id/songs/:songId')
  removeSong(
    @Param('id') playlistId: string,
    @Param('songId') songId: string,
  ) {
    return this.playlistsService.removeSong(
      playlistId,
      songId,
      this.TEMP_USER_ID,
    );
  }

  // =========================
  // SOFT DELETE PLAYLIST
  // =========================
  @Delete(':id')
  softDelete(@Param('id') playlistId: string) {
    return this.playlistsService.softDelete(
      playlistId,
      this.TEMP_USER_ID,
    );
  }
}
