import {ReactElement} from 'react';
import {SomeType} from '@octaved/node-details/src/isSomeType';

interface Props {
  type?: SomeType;
}

export function SomeComponent({type}: Props): ReactElement | null {
  if (!type) {
    return null;
  }

  return <></>;
}
