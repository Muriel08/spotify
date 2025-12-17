import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Song extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  artist: string;

  @Prop()
  album?: string;

  @Prop()
  year?: number;

  @Prop({ required: true })
  duration: number;

  @Prop()
  description?: string;

  @Prop()
  releaseDate?: Date;

  @Prop()
  releaseTime?: string;

  @Prop()
  contactEmail?: string;

  @Prop({ default: true })
  isActive: boolean;
}

export const SongSchema = SchemaFactory.createForClass(Song);
