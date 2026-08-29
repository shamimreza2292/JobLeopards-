import { Country } from './countries-phonenumber.interface';

export const Countries: Country[] = [
    {
      id: 1,
      name: 'Bangladesh',
      code: '+880',
      iso: 'BD',
      minLength: 10,
      maxLength: 10,
      pattern: /^1[3-9]\d{8}$/
    },
    // {
    //   name: 'India',
    //   code: '+91',
    //   iso: 'IN',
    //   minLength: 10,
    //   maxLength: 10,
    //   pattern: /^[6-9]\d{9}$/
    // },
    {
      id: 2,
      name: 'Thailand',
      code: '+66',
      iso: 'TH',
      minLength: 9,
      maxLength: 9,
      pattern: /^[689]\d{8}$/
    },
    {
      id: 3,
      name: 'Canada',
      code: '+1',
      iso: 'CA',
      minLength: 10,
      maxLength: 10,
      pattern: /^[2-9]\d{2}[2-9]\d{6}$/
    },
    {
      id: 4,
      name: 'Australia',
      code: '+61',
      iso: 'AU',
      minLength: 9,
      maxLength: 9,
      pattern: /^4\d{8}$/
    },
    {
      id: 5,
      name: 'New Zealand',
      code: '+64',
      iso: 'NZ',
      minLength: 8,
      maxLength: 10,
      pattern: /^2\d{7,9}$/
    },
    {
      id: 6,
      name: 'Malaysia',
      code: '+60',
      iso: 'MY',
      minLength: 9,
      maxLength: 10,
      pattern: /^1\d{8,9}$/
    }
  ];