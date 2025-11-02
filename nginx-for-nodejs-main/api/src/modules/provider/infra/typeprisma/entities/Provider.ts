import { Exclude } from 'class-transformer';

class Provider {
  id: string;
  name: string;
  email?: string;
  phone?: string;

  @Exclude()
  created_at: Date;

  @Exclude()
  updated_at: Date;
}

export { Provider };
