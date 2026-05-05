import { useMemo } from 'react';
import { IMPACT_METRICS, CITY_ENVIRONMENTAL_FACTORS } from '../data/constants';

export const useImpactCalculations = (value, cityMode) => {
    const localFactors = CITY_ENVIRONMENTAL_FACTORS[cityMode];

    const stats = useMemo(() => {
        const annual = value * 365;
        return {
            annualWaste: annual,
            waterContamination: annual * IMPACT_METRICS.water,
            microplastics: annual * IMPACT_METRICS.fibers,
            carbon: annual * IMPACT_METRICS.carbon,
            localCost: annual * localFactors.remediationCostPerUnit
        };
    }, [value, localFactors]);

    return { stats, localFactors };
};
