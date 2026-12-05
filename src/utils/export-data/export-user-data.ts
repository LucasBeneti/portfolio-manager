import { EXPORTABLE_KEYS, readRaw } from '@/lib/storage';
import { toast } from 'sonner';

export function exportUserData() {
  try {
    const data: Record<string, string> = {};
    for (const key of EXPORTABLE_KEYS) {
      data[key] = readRaw(key) ?? '';
    }

    const jsonString = JSON.stringify(data, null, 2);

    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `user-data-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
    toast.success('Arquivo exportado com sucesso!');
  } catch (error) {
    console.error('Error exporting data from localStorage:', error);
    toast.error('Failed to export data. See console for details.');
  }
}
