import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { SongsModule } from './songs/songs.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PlaylistsModule } from './playlists/playlists.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGO_URI || 'mongodb://mongo:27017/musicdb',
    ),
    SongsModule,
    UsersModule,
    AuthModule,
    PlaylistsModule,
  ],
})
export class AppModule {}
