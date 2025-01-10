import { ScreenRecord } from 'src/types/systemSettings/screen';

export type CreateScreenFormRequest = {
  id: string;
  obj: {
    value: string;
    label: string;
  };
  winNo: string;
  anceObj: ScreenRecord;
  objLevel: 0;
  pictName: string;
  selePict: string;
  callNo: string;
  objNoSeq: string;
};
