import { When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';
import _ from 'lodash';
import { CustomWorld } from '../support/world';

When('I send a GET request to {string}', async function (this: CustomWorld, endpoint: string) {
  this.responseData = await this.api.get(endpoint);
});

When(
  'I send a POST request to {string} with body:',
  async function (this: CustomWorld, endpoint: string, body: string) {
    this.responseData = await this.api.post(endpoint, JSON.parse(body));
  }
);

When(
  'I send a PUT request to {string} with body:',
  async function (this: CustomWorld, endpoint: string, body: string) {
    this.responseData = await this.api.put(endpoint, JSON.parse(body));
  }
);

When('I send a DELETE request to {string}', async function (this: CustomWorld, endpoint: string) {
  this.responseData = await this.api.delete(endpoint);
});

Then('the response status code should be {int}', function (this: CustomWorld, status: number) {
  expect(this.responseData.status).to.equal(status);
});

Then(
  'the response should contain a {string} array',
  function (this: CustomWorld, field: string) {
    const value = _.get(this.responseData.body, field);
    expect(value).to.be.an('array');
  }
);

Then(
  'the response field {string} should equal {string}',
  function (this: CustomWorld, field: string, expected: string) {
    const actual = _.get(this.responseData.body, field);
    expect(String(actual)).to.equal(expected);
  }
);
