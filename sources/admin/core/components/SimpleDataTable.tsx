import { isArray } from 'lodash';
import React, { FC, useMemo } from 'react';

export const SimpleDataTable: FC<{ data: unknown }> = ({ data }) => {
  const headers = useMemo(() => {
    if (isArray(data) && data.length > 1) {
      return Object.keys(data[0]);
    }
    return [];
  }, [data]);

  if (!isArray(data)) return null;
  return (
    <table style={{ width: '100%' }}>
      <thead>
        <tr style={{ textAlign: 'left', fontWeight: 'bold' }}>
          {headers.map((col, index) => (
            <td key={index}>{col}</td>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            {headers.map((col) => (
              <td key={`${index}-${col}`}>{row[col]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
