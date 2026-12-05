import { asset } from '../variants.js';

export default function Device({ screen, alt, priority = false, sizes = '(max-width: 699px) 62vw, 240px' }) {
  const cropRecap = screen === 'recap';
  const widths = priority ? [400, 520, 720] : [400, 720];
  const list = (extension) => widths.map((width) => `${asset(`${screen}-${width}.${extension}`)} ${width}w`).join(', ');
  const device = (
    <img
      className={cropRecap ? undefined : 'device'}
      src={asset(`${screen}-400.webp`)}
      srcSet={list('webp')}
      sizes={sizes}
      width="400"
      height="833"
      alt={alt}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : undefined}
    />
  );
  if (cropRecap) return <div className="device device-recap">{device}</div>;

  return priority ? (
    <picture className="device-picture">
      <source type="image/avif" srcSet={list('avif')} sizes={sizes} />
      {device}
    </picture>
  ) : device;
}
