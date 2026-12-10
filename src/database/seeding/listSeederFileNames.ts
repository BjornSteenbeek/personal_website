const seederFileExtension = ".ts";
const testFileExtension = ".test.ts";

function isSeederFile(fileName: string) {
	return (
		fileName.endsWith(seederFileExtension) &&
		!fileName.endsWith(testFileExtension)
	);
}

export function listSeederFileNames(fileNames: string[]): string[] {
	return fileNames.filter(isSeederFile).sort();
}

export function seederNameFromFileName(fileName: string): string {
	return fileName.slice(0, -seederFileExtension.length);
}
