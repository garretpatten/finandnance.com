import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { enableAutoUnmount, mount } from '@vue/test-utils';
import { createPinia } from 'pinia';
import { createMemoryHistory, createRouter } from 'vue-router';
import { routes } from '../router';
import { useMenuStore } from '../stores/menu';
import App from '../App.vue';

enableAutoUnmount(afterEach);

const mountApp = async (initialPath = '/') => {
  const router = createRouter({ history: createMemoryHistory(), routes });
  const pinia = createPinia();

  await router.push(initialPath);
  await router.isReady();

  const wrapper = mount(App, { global: { plugins: [pinia, router] } });

  return { wrapper, router, menuStore: useMenuStore(pinia) };
};

describe('App shell', () => {
  beforeEach(() => {
    document.body.style.overflow = '';
  });

  it('marks the skip link, main content, and footer inert while the menu is open', async () => {
    const { wrapper, menuStore } = await mountApp();

    const skipLink = wrapper.find('a[href="#main-content"]');
    const main = wrapper.find('main#main-content');
    const footer = wrapper.find('footer');

    expect(skipLink.attributes('inert')).toBeUndefined();
    expect(main.attributes('inert')).toBeUndefined();
    expect(footer.attributes('inert')).toBeUndefined();

    menuStore.open();
    await nextTick();

    expect(skipLink.attributes('inert')).toBeDefined();
    expect(main.attributes('inert')).toBeDefined();
    expect(footer.attributes('inert')).toBeDefined();

    menuStore.close();
    await nextTick();

    expect(skipLink.attributes('inert')).toBeUndefined();
    expect(main.attributes('inert')).toBeUndefined();
    expect(footer.attributes('inert')).toBeUndefined();
  });

  it('announces route changes through the aria-live region', async () => {
    const { wrapper, router } = await mountApp();

    const liveRegion = wrapper.find('[aria-live="polite"]');
    expect(liveRegion.text()).toBe('Home page loaded');

    await router.push('/books');
    await nextTick();

    expect(liveRegion.text()).toBe('Books page loaded');
  });

  it('renders the home view for unknown paths via the catch-all redirect', async () => {
    const { wrapper, router } = await mountApp();

    await router.push('/does-not-exist');
    await nextTick();

    expect(router.currentRoute.value.path).toBe('/');
    expect(wrapper.find('main#main-content h1').text()).toBe('Fin & Nance');
  });
});
