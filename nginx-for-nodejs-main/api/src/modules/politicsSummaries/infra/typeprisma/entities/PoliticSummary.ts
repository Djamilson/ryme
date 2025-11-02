import { PoliticSummaryItem } from '@modules/politicsSummariesItems/infra/typeprisma/entities/PoliticSummaryItem';
import { Exclude } from 'class-transformer';

class PoliticSummary {
  politics_summaries_items?: PoliticSummaryItem[];

  id: string;
  title: string;
  sub_title: string;
  status: boolean;

  @Exclude()
  created_at: Date;
  updated_at: Date;
}

export { PoliticSummary };
