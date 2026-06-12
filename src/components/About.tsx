import SectionHeader from './SectionHeader';
import SectionSurface from './SectionSurface';
import { BRAND_POSITIONING, BRAND_PROMISE } from '../content/brandContent';

export default function About() {
  return (
    <SectionSurface id="about" variant="gradient">
      <div className="container-site">
        <SectionHeader title={BRAND_POSITIONING} description={BRAND_PROMISE} compact />
      </div>
    </SectionSurface>
  );
}
