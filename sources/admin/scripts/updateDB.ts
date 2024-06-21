import { Migrate } from '@prisma/migrate';

const updateDB = async () => {
  process.env.DATABASE_URL = process.env.POSTGRES_URL;
  const migrate = new Migrate('./schema.prisma');
  const r = await migrate.push({
    force: true,
  });
  migrate.stop();
  console.log(r);
  process.exit();
};

updateDB();
