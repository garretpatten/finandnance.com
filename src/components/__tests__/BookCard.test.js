import { beforeEach, describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import BookCard from '../BookCard.vue';

const mountWithRouter = (book) => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: { template: '<div />' } }],
  });

  return mount(BookCard, {
    props: { book },
    global: { plugins: [router] },
  });
};

const baseBook = {
  title: 'The Little Borrowing Brother',
  description: 'Fin needs money fast, so he turns to his sister Nance.',
  topic: 'Borrowing',
};

describe('BookCard', () => {
  beforeEach(() => {
    delete window.open;
  });

  it('renders the title and description', () => {
    const wrapper = mountWithRouter({ ...baseBook });

    expect(wrapper.text()).toContain(baseBook.title);
    expect(wrapper.text()).toContain(baseBook.description);
  });

  it('shows the cover image when a cover is provided', () => {
    const wrapper = mountWithRouter({
      ...baseBook,
      cover: '/assets/images/little-borrowing-brother-cover.webp',
    });

    const cover = wrapper.find('img');
    expect(cover.exists()).toBe(true);
    expect(cover.attributes('src')).toBe('/assets/images/little-borrowing-brother-cover.webp');
    expect(cover.attributes('alt')).toBe(`${baseBook.title} cover`);
    // Covers are preloaded in index.html and must render eagerly so
    // switching to the books view shows them instantly.
    expect(cover.attributes('loading')).toBeUndefined();
  });

  it('falls back to a text placeholder when the cover is missing', () => {
    const wrapper = mountWithRouter({ ...baseBook });

    expect(wrapper.find('img').exists()).toBe(false);
    expect(wrapper.text()).toContain(baseBook.title);
  });

  it('shows the buy link for an available book', () => {
    const wrapper = mountWithRouter({
      ...baseBook,
      status: 'available',
      buyLink: 'https://www.amazon.com/dp/B0G5PMK92F',
    });

    const link = wrapper.find('a');
    expect(link.exists()).toBe(true);
    expect(link.attributes('href')).toBe('https://www.amazon.com/dp/B0G5PMK92F');
    expect(link.text()).toContain('Buy on Amazon');
  });

  it('shows Coming Soon for an in-production book', () => {
    const wrapper = mountWithRouter({ ...baseBook, status: 'in-production' });

    expect(wrapper.find('a').exists()).toBe(false);
    expect(wrapper.text()).toContain('Coming Soon!');
  });

  it('styles the Money Management placeholder with the butter cover', () => {
    const wrapper = mountWithRouter({ ...baseBook, topic: 'Money Management' });

    const placeholder = wrapper.find('.overflow-hidden');
    expect(placeholder.classes()).toEqual(
      expect.arrayContaining(['bg-butter-900/60', 'text-butter-100', 'border-butter-700']),
    );
  });

  it('styles an unknown topic with the neutral placeholder', () => {
    const wrapper = mountWithRouter({ ...baseBook, topic: 'Bartering' });

    const placeholder = wrapper.find('.overflow-hidden');
    expect(placeholder.classes()).toEqual(
      expect.arrayContaining(['bg-gray-800', 'text-gray-100', 'border-gray-700']),
    );
  });

  it('renders no call to action for an available book without a buy link', () => {
    const wrapper = mountWithRouter({ ...baseBook, status: 'available' });

    expect(wrapper.find('a').exists()).toBe(false);
    expect(wrapper.text()).not.toContain('Coming Soon!');
  });
});
