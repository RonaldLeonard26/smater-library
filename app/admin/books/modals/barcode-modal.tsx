import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import useCopies from '../hooks/useCopies';
import { Button } from '@/components/ui/button';
import { BarcodeIcon, Download, Plus, PrinterCheck } from 'lucide-react';
import useGetBarcode from '../hooks/useGetBarcode';
import { useMemo, useState } from 'react';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import useAddCopies from '../hooks/useAddCopies';
import { Spinner } from '@/components/ui/spinner';
import { Controller } from 'react-hook-form';
import useDeleteCopy from '../hooks/useDeleteCopy';
import { getBarcodeColumns } from '../components/barcode-columns';
import DataTable from '@/components/data-table/date-table';

interface PropsTypes {
  children: React.ReactNode;
  bookId: string;
}
export default function BarcodeModal({ bookId, children }: PropsTypes) {
  const [open, setOpen] = useState(false);
  const { copies } = useCopies(bookId);
  const {
    downloadSingleBarcode,
    downloadAllBarcode,
    handlePrintSingle,
    handlePrintAll,
    barcodeRefs,
  } = useGetBarcode(copies);

  const { control, handleSubmit, handleSave, isPending } = useAddCopies(bookId);
  const { mutateDelete, isPendingDelete } = useDeleteCopy(bookId);

  const columns = useMemo(
    () =>
      getBarcodeColumns({
        barcodeRefs,
        onDownload: downloadSingleBarcode,
        onPrint: handlePrintSingle,
        onDelete: mutateDelete,
        isPendingDelete,
      }),
    [
      barcodeRefs,
      downloadSingleBarcode,
      handlePrintSingle,
      mutateDelete,
      isPendingDelete,
    ],
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="flex max-h-[90vh] !max-w-5xl flex-col gap-0 overflow-hidden p-0 print:max-w-none print:shadow-none">
        <DialogHeader className="shrink-0 border-b bg-white px-6 py-4 print:hidden">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-teal-50 p-2 text-teal-600">
              <BarcodeIcon className="h-5 w-5" />
            </div>
            <div>
              <DialogTitle>Kelola Eksemplar & Barcode Buku</DialogTitle>
              <DialogDescription>
                Tambahkan stok eksemplar baru, unduh gambar PNG, atau cetak
                label barcode.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* 3. BODY TENGAH: Area yang dapat di-scroll (overflow-y-auto) */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 scrollbar-thin print:hidden">
          {/* Ringkasan & Form Tambah Eksemplar */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Total Eksemplar Terdaftar
              </p>
              <p className="text-2xl font-bold text-slate-900">
                {copies.length}{' '}
                <span className="text-sm font-normal text-slate-500">buku</span>
              </p>
            </div>

            <form
              onSubmit={handleSubmit(handleSave)}
              className="w-full sm:max-w-xs"
            >
              <Controller
                control={control}
                name="copies"
                render={({ field: { onChange, ...field }, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    className="space-y-1.5"
                  >
                    <FieldLabel
                      htmlFor={field.name}
                      className="text-xs font-medium text-slate-700"
                    >
                      Tambah Jumlah Eksemplar
                    </FieldLabel>
                    <div className="flex items-center gap-2">
                      <Input
                        {...field}
                        id={field.name}
                        min={1}
                        placeholder="Jumlah..."
                        className="bg-white"
                        aria-invalid={fieldState.invalid}
                        onChange={(e) => onChange(e.target.valueAsNumber || 0)}
                        type="number"
                      />
                      <Button
                        type="submit"
                        disabled={isPending}
                        className="shrink-0 gap-1.5 bg-teal-600 text-white hover:bg-teal-700"
                      >
                        {isPending ? (
                          <Spinner className="size-4" />
                        ) : (
                          <>
                            <Plus className="h-4 w-4" />
                            Tambah
                          </>
                        )}
                      </Button>
                    </div>
                    {fieldState.invalid && (
                      <FieldError
                        className="text-xs text-destructive"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </form>
          </div>

          {/* DataTable mengikuti scroll area tengah (tanpa max-h terpisah) */}
          <DataTable
            data={copies}
            columns={columns}
            getRowId={(row) => row.id}
            emptyMessage="Belum ada eksemplar buku. Tambahkan jumlah buku di atas."
          />
        </div>

        {/* 4. FOOTER: Tetap diam di bawah */}
        <DialogFooter className="shrink-0 border-t bg-slate-50/50 px-6  print:hidden">
          <div className="flex w-full flex-col-reverse gap-2 items-center py-4 sm:w-auto sm:flex-row">
            <Button
              type="button"
              onClick={downloadAllBarcode}
              disabled={copies.length === 0}
              variant="outline"
              className="gap-2 bg-white"
            >
              <Download className="h-4 w-4" />
              Unduh Semua ({copies.length})
            </Button>
            <Button
              type="button"
              onClick={handlePrintAll}
              disabled={copies.length === 0}
              className="gap-2 bg-slate-900 text-white hover:bg-slate-800"
            >
              <PrinterCheck className="h-4 w-4" />
              Cetak Semua Label
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
