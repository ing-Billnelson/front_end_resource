/**
 * Files facade — adapter over the new backend `file-controller` (`/api/files`).
 * Keeps the legacy method names/signatures (`uploadFile`, `downloadFile`) and unwraps
 * the `ApiResponse` envelope on upload.
 */
import { FileControllerService } from "@/lib/generated";
import { unwrap } from "@/lib/api-envelope";

export class FilesService {
    static uploadFile(formData?: Record<string, any>): Promise<any> {
        return Promise.resolve(
            FileControllerService.uploadFile({ formData: formData as any })
        ).then((r) => unwrap<any>(r));
    }
    static downloadFile(id: string): Promise<any> {
        return Promise.resolve(FileControllerService.downloadFile({ fileId: id }));
    }
}
