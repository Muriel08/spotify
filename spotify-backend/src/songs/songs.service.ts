import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Song } from './schemas/song.schema';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';

@Injectable()
export class SongsService {
  constructor(
    @InjectModel(Song.name)
    private readonly songModel: Model<Song>,
  ) {}

  async findAll(artist?: string, title?: string) {
    const query: any = { isActive: true };

    if (artist) {
      query.artist = { $regex: artist, $options: 'i' };
    }

    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }

    return this.songModel.find(query);
  }

  async create(createSongDto: CreateSongDto) {
    const song = new this.songModel({
      ...createSongDto,
      isActive: true,
    });

    return song.save();
  }

  async update(id: string, updateSongDto: UpdateSongDto) {
    const song = await this.songModel.findByIdAndUpdate(
      id,
      updateSongDto,
      { new: true },
    );

    if (!song) {
      throw new NotFoundException('Song not found');
    }

    return song;
  }

  async softDelete(id: string) {
    const song = await this.songModel.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true },
    );

    if (!song) {
      throw new NotFoundException('Song not found');
    }

    return song;
  }
}
