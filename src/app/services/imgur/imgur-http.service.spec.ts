import { TestBed } from '@angular/core/testing';

import { ImgurHttpService } from './imgur-http.service';

describe('ImgurServiceService', () => {
  let service: ImgurHttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ImgurHttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
