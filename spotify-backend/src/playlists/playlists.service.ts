import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Playlist } from './schemas/playlist.schema';

@Injectable()
export class PlaylistsService {
  constructor(
    @InjectModel(Playlist.name)
    private readonly playlistModel: Model<Playlist>,
  ) {}

  // =====================
  // CREATE
  // =====================
  async create(name: string, userId: string) {
    const playlist = new this.playlistModel({
      name,
      userId: new Types.ObjectId(userId),
      songs: [],
      isActive: true,
    });

    return playlist.save();
  }

  // =====================
  // FIND USER PLAYLISTS
  // =====================
  async findUserPlaylists(userId: string) {
    return this.playlistModel
      .find({
        userId: new Types.ObjectId(userId),
        isActive: true,
      })
      .populate('songs')
      .exec();
  }

  // =====================
  // ADD SONG
  // =====================
  async addSong(
    playlistId: string,
    songId: string,
    userId: string,
  ) {
    const playlist = await this.playlistModel.findById(playlistId);

    if (!playlist || !playlist.isActive) {
      throw new NotFoundException('Playlist no encontrada');
    }

    if (!playlist.userId.equals(userId)) {
      throw new ForbiddenException('No sos dueño de la playlist');
    }

    const songObjectId = new Types.ObjectId(songId);

    // 🚫 evitar duplicados
    if (
      playlist.songs.some((id) =>
        id.equals(songObjectId),
      )
    ) {
      return playlist.populate('songs');
    }

    playlist.songs.push(songObjectId);
    await playlist.save();

    return playlist.populate('songs');
  }

  // =====================
  // REMOVE SONG
  // =====================
  async removeSong(
    playlistId: string,
    songId: string,
    userId: string,
  ) {
    const playlist = await this.playlistModel.findById(playlistId);

    if (!playlist || !playlist.isActive) {
      throw new NotFoundException('Playlist no encontrada');
    }

    if (!playlist.userId.equals(userId)) {
      throw new ForbiddenException('No sos dueño de la playlist');
    }

    playlist.songs = playlist.songs.filter(
      (id) => !id.equals(songId),
    );

    await playlist.save();
    return playlist.populate('songs');
  }

  // =====================
  // SOFT DELETE
  // =====================
  async softDelete(
    playlistId: string,
    userId: string,
  ) {
    const playlist = await this.playlistModel.findById(playlistId);

    if (!playlist) {
      throw new NotFoundException('Playlist no encontrada');
    }

    if (!playlist.userId.equals(userId)) {
      throw new ForbiddenException('No sos dueño de la playlist');
    }

    playlist.isActive = false;
    return playlist.save();
  }

  // =====================
  // (Opcional) FIND ALL – DEBUG
  // =====================
  async findAll() {
    return this.playlistModel.find().populate('songs');
  }
}
