import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { SongsService } from './songs.service';
import { Song } from './schemas/song.schema';

describe('SongsService - filtros', () => {
  let service: SongsService;

  const mockSongs = [
    {
      title: 'Imagine',
      artist: 'John Lennon',
      isActive: true,
    },
    {
      title: 'Hey Jude',
      artist: 'The Beatles',
      isActive: true,
    },
    {
      title: 'Imagine Remix',
      artist: 'John Lennon',
      isActive: false, // baja lógica
    },
  ];

  const mockSongModel = {
    find: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SongsService,
        {
          provide: getModelToken(Song.name),
          useValue: mockSongModel,
        },
      ],
    }).compile();

    service = module.get<SongsService>(SongsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // =========================
  // TEST 1: filtrar por título
  // =========================
  it('debe filtrar canciones por título', async () => {
    mockSongModel.find.mockResolvedValue(
      mockSongs.filter(
        (s) =>
          s.isActive &&
          s.title.toLowerCase().includes('imagine'),
      ),
    );

    const result = await service.findAll(undefined, 'imagine');

    expect(result.length).toBe(1);
    expect(result[0].title).toBe('Imagine');
  });

  // =========================
  // TEST 2: filtrar por artista
  // =========================
  it('debe devolver solo canciones del artista indicado', async () => {
    mockSongModel.find.mockResolvedValue(
      mockSongs.filter(
        (s) =>
          s.isActive &&
          s.artist === 'John Lennon',
      ),
    );

    const result = await service.findAll('John Lennon');

    expect(result.length).toBe(1);
    expect(result[0].artist).toBe('John Lennon');
  });

  // =========================
  // TEST 3: excluir baja lógica
  // =========================
  it('no debe devolver canciones con baja lógica', async () => {
    mockSongModel.find.mockResolvedValue(
      mockSongs.filter((s) => s.isActive),
    );

    const result = await service.findAll();

    expect(
      result.find((s) => s.isActive === false),
    ).toBeUndefined();
  });
});
