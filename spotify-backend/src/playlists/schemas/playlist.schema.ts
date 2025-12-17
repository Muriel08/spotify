import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Song } from '../../songs/schemas/song.schema';

@Schema({ timestamps: true })
export class Playlist extends Document {
  @Prop({ required: true })
  name: string;

  // 🔑 DUEÑO DE LA PLAYLIST
  @Prop({
    type: Types.ObjectId,
    ref: 'User',
    required: true,
  })
  userId: Types.ObjectId;

  // 🎵 CANCIONES
  @Prop({
    type: [{ type: Types.ObjectId, ref: Song.name }],
    default: [],
  })
  songs: Types.ObjectId[];

  // 🗑️ BAJA LÓGICA
  @Prop({ default: true })
  isActive: boolean;
}

export const PlaylistSchema =
  SchemaFactory.createForClass(Playlist);
