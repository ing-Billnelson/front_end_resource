import { describe, it, expect } from 'vitest';
import type { BusinessActorRequest } from '@/lib/models/BusinessActorRequest';

describe('BusinessActorRequest', () => {
    it('should compile with photoId property', () => {
        const request: BusinessActorRequest = {
            name: 'Test Actor',
            photoId: 'uuid-1234',
        };

        expect(request.name).toBe('Test Actor');
        expect(request.photoId).toBe('uuid-1234');
    });
});
