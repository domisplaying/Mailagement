import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { UserService } from './user.service';
import { HttpClient } from '@angular/common/http';

describe('UserService', () => { //name
  let userService: UserService;
  let http: HttpClient;
  let httpController: HttpTestingController;

  beforeEach(() => { //executed before each test case
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserService]
    }); //configurations for module
    userService = TestBed.inject(UserService);
    http = TestBed.inject(HttpClient);
    httpController = TestBed.inject(HttpTestingController);
  });

  it('User Service should be created', () => { //first unit test
    expect(userService).toBeDefined(); //check whether it is defined
  });
});
