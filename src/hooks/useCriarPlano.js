import { useState } from 'react';
import { criarPlano } from '../services/planosService';

export function useCriarPlano() {
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function submit(formPlano) {

        try {

            setLoading(true);
            setError(null);
            await criarPlano(formPlano);

        } catch (err) {

            setError(err);
            throw err;

        } finally {

            setLoading(false);

        }
    }

    return { submit, loading, error };
}
