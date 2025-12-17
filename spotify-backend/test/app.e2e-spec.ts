import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Spotify E2E Flow', () => {
  let app: INestApplication;
  let token: string;
  let songId: string;
  let playlistId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule =
      await Test.createTestingModule({
        imports: [AppModule],
      }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('Login usuario', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'admin@test.com',
        password: '123456',
      });

    token = res.body.access_token;
    expect(token).toBeDefined();
  });

  it('Listar canciones', async () => {
    const res = await request(app.getHttpServer())
      .get('/songs');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);

    songId = res.body[0]._id;
  });

  it('Filtrar canciones por artista', async () => {
    const res = await request(app.getHttpServer())
      .get('/songs')
      .query({ artist: 'Test' });

    expect(res.status).toBe(200);
  });

  it('Crear playlist', async () => {
    const res = await request(app.getHttpServer())
      .post('/playlists')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Mi Playlist E2E' });

    expect(res.status).toBe(201);
    playlistId = res.body._id;
  });

  it('Agregar canción a playlist', async () => {
    const res = await request(app.getHttpServer())
      .post(`/playlists/${playlistId}/songs/${songId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(201);
  });

  afterAll(async () => {
    await app.close();
  });
});
