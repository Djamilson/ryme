import { ICreateProviderDTO } from '@modules/provider/dtos/ICreateProviderDTO';
import { Provider } from '@modules/provider/infra/typeprisma/entities/Provider';
import { IDataPageDTO, IPropsUpdateData } from '@modules/__DTOS';

export type ITotalProviderDTO = {
  result: Provider[];
  total: number;
};

interface IProvidersRepository {
  allProviderPagination(data: IDataPageDTO): Promise<ITotalProviderDTO>;

  findById(id: string): Promise<Provider | null>;
  create(data: ICreateProviderDTO): Promise<Provider>;
  update({ id, updateData }: IPropsUpdateData): Promise<Provider>;
}

export { IProvidersRepository };
