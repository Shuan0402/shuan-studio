import { useState } from 'react';
import { experienceData } from '../../../data/experience';
import type { SectionProps } from '../../../types/section';
import { SectionHeading } from '../../ui/SectionHeading';
import { Card } from '../../ui/Card';
import { ExperienceNav } from './ExperienceNav';
import { ExperienceList } from './ExperienceList';

export function Experience({ id, ref }: SectionProps) {
  const [activeCategory, setActiveCategory] = useState(experienceData[0].category);

  const categories = experienceData.map(group => group.category);
  const activeGroup = experienceData.find(group => group.category === activeCategory);

  return (
    <section
      id={id}
      ref={ref}
      className="w-full h-auto md:h-full py-10 px-4 md:px-10 flex flex-col items-center overflow-x-hidden"
    >
      <SectionHeading>Experience</SectionHeading>

      {/* 主要內容卡片 */}
      <Card className="p-6 md:p-12 flex-1 flex flex-col min-h-0 mb-10 md:mb-0">
        <div className="flex flex-col md:flex-row gap-0 flex-1 min-h-0">
          <ExperienceNav
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          <div className="flex-1 mt-6 md:mt-0 md:pl-12 relative min-h-0 overflow-visible md:overflow-hidden">
            {activeGroup && <ExperienceList items={activeGroup.items} />}
          </div>
        </div>
      </Card>
    </section>
  );
}
