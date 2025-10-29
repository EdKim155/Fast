import { DataSource } from 'typeorm';
import { Template } from '../entities/template.entity';

export async function seedDatabase(dataSource: DataSource) {
  const templateRepository = dataSource.getRepository(Template);

  const templates = [
    {
      code: 'classic',
      title: 'Классическое поздравление',
      description: 'Традиционное новогоднее поздравление от Деда Мороза с тёплыми словами и пожеланиями',
      durationSeconds: 45,
      voiceOptions: ['dedmoroz'],
      locales: ['ru'],
      previewUrl: 'https://example.com/previews/classic.mp4',
      thumbnailUrl: 'https://example.com/thumbnails/classic.jpg',
      price: 299,
      category: 'neutral',
      active: true,
    },
    {
      code: 'snow-tale',
      title: 'Снежная сказка',
      description: 'Волшебное поздравление с элементами сказки и приключений в зимнем лесу',
      durationSeconds: 60,
      voiceOptions: ['dedmoroz'],
      locales: ['ru'],
      previewUrl: 'https://example.com/previews/snow-tale.mp4',
      thumbnailUrl: 'https://example.com/thumbnails/snow-tale.jpg',
      price: 399,
      category: 'kids',
      active: true,
    },
    {
      code: 'superhero',
      title: 'Супергеройское поздравление',
      description: 'Дед Мороз в роли супергероя! Для активных и смелых детей',
      durationSeconds: 50,
      voiceOptions: ['dedmoroz'],
      locales: ['ru'],
      previewUrl: 'https://example.com/previews/superhero.mp4',
      thumbnailUrl: 'https://example.com/thumbnails/superhero.jpg',
      price: 449,
      category: 'kids',
      active: true,
    },
    {
      code: 'humor',
      title: 'С юмором',
      description: 'Весёлое и позитивное поздравление с шутками и неожиданными поворотами',
      durationSeconds: 55,
      voiceOptions: ['dedmoroz'],
      locales: ['ru'],
      previewUrl: 'https://example.com/previews/humor.mp4',
      thumbnailUrl: 'https://example.com/thumbnails/humor.jpg',
      price: 349,
      category: 'humor',
      active: true,
    },
    {
      code: 'adult',
      title: 'Для взрослых',
      description: 'Ироничное поздравление для взрослых с лёгким юмором',
      durationSeconds: 40,
      voiceOptions: ['dedmoroz'],
      locales: ['ru'],
      previewUrl: 'https://example.com/previews/adult.mp4',
      thumbnailUrl: 'https://example.com/thumbnails/adult.jpg',
      price: 399,
      category: 'adult',
      active: true,
    },
  ];

  for (const templateData of templates) {
    const existing = await templateRepository.findOne({
      where: { code: templateData.code },
    });

    if (!existing) {
      const template = templateRepository.create(templateData);
      await templateRepository.save(template);
      console.log(`Created template: ${templateData.title}`);
    } else {
      console.log(`Template already exists: ${templateData.title}`);
    }
  }

  console.log('Database seeding completed!');
}
