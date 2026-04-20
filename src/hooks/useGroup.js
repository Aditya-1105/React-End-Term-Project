import { useContext } from 'react';
import { GroupContext } from '../context/GroupContext';

export function useGroup() {
  const context = useContext(GroupContext);
  if (context === undefined) {
    throw new Error('useGroup must be used within a GroupProvider');
  }
  return context;
}
