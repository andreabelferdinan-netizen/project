import { TestBed } from '@angular/core/testing';

import { SongAPI } from './song-api';

describe('SongAPI', () => {
  let service: SongAPI;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SongAPI);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
