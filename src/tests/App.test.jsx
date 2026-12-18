import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from '../App';
import i18n from '../i18n';

beforeEach(async () => {
  window.location.hash = '#/';
  await i18n.changeLanguage('es');
});

test('renders the home page content', async () => {
  render(<App />);

  expect(
    await screen.findByText(
      'Construyo productos de IA y sistemas backend que funcionan.',
      {},
      { timeout: 10000 }
    )
  ).toBeInTheDocument();
});

test('switches language to English', async () => {
  render(<App />);

  await screen.findByText(
    'Construyo productos de IA y sistemas backend que funcionan.',
    {},
    { timeout: 10000 }
  );

  const toggle = screen.getByRole('button', { name: 'Cambiar idioma a inglés' });
  fireEvent.click(toggle);

  expect(await screen.findByRole('link', { name: 'Home' })).toBeInTheDocument();
});

test('advances and pauses the featured project carousel', async () => {
  render(<App />);

  expect(
    await screen.findByRole('link', { name: 'Ver proyecto: Neeucom' })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Proyecto siguiente' }));

  expect(
    screen.getByRole('link', { name: 'Ver proyecto: Clasificador de huevos de gallina quebrados' })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Pausar presentación' }));

  expect(screen.getByRole('button', { name: 'Reanudar presentación' }))
    .toHaveAttribute('aria-pressed', 'true');
});

test('uses solid color blocks for project artwork', async () => {
  render(<App />);

  const featuredVisual = await screen.findByRole('link', { name: 'Ver proyecto: Neeucom' });
  expect(featuredVisual).toHaveClass('project-color--blue');
  expect(featuredVisual.querySelector('img')).toBeNull();
  expect(document.querySelectorAll('.work-tile img')).toHaveLength(0);

  fireEvent.click(
    within(screen.getByRole('navigation', { name: 'Navegación principal' }))
      .getByRole('link', { name: 'Proyectos' })
  );
  await screen.findByRole('heading', { name: 'Neeucom', level: 3 });

  const projectVisual = document.querySelector('.project-card__visual');
  expect(projectVisual).toHaveClass('project-color--blue');
  expect(projectVisual.querySelector('img')).toBeNull();
});

test('preserves the main content and contact links on internal pages', async () => {
  render(<App />);

  const navigation = within(await screen.findByRole('navigation', { name: 'Navegación principal' }));

  fireEvent.click(navigation.getByRole('link', { name: 'Sobre mí' }));
  expect(
    await screen.findByRole('heading', { name: /Ingeniería orientada a producto/, level: 1 })
  ).toBeInTheDocument();

  fireEvent.click(navigation.getByRole('link', { name: 'Proyectos' }));
  expect(await screen.findByRole('heading', { name: 'Neeucom', level: 3 })).toBeInTheDocument();

  fireEvent.click(navigation.getByRole('link', { name: 'Servicios' }));
  expect(
    await screen.findByRole('heading', { name: /Soporte técnico y desarrollo/, level: 1 })
  ).toBeInTheDocument();

  fireEvent.click(navigation.getByRole('link', { name: 'Contacto' }));
  expect(
    await screen.findByRole('link', { name: /ayrtonarc@gmail.com/ })
  ).toHaveAttribute('href', 'mailto:ayrtonarc@gmail.com');
});

test('shows a localized not found page for unknown routes', async () => {
  window.location.hash = '#/ruta-inexistente';
  render(<App />);

  expect(
    await screen.findByRole('heading', { name: 'Página no encontrada' })
  ).toBeInTheDocument();

  expect(screen.getByRole('link', { name: 'Volver al inicio ↗' }))
    .toHaveAttribute('href', '#/');
});
