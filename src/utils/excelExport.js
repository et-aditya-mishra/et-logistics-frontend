export async function loadExcelExportModules() {
  const [excelModule, fileSaverModule] = await Promise.all([
    import('xlsx'),
    import('file-saver'),
  ]);
  const { utils, write } = excelModule;
  const saveAs = fileSaverModule.default;

  return { utils, write, saveAs };
}
