import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUnitOfMeasurementConversions } from 'src/redux/Actions/VehicleTracking';

export const usePreferredUom = () => {
  const dispatch = useDispatch();
  const tenantOrganisationId = useSelector(
    (state) => state.authReducer.userData?.organisations?.id,
  );
  const { preferredUom: reducerPreferredUom, preferredUomConversions } =
    useSelector((state) => state.vehicleTrackingReducer);

  // Preferred unit and its conversions, checked in the reducer, then in local
  // storage
  const storedPreferredUom =
    reducerPreferredUom || JSON.parse(localStorage.getItem('preferredUom'));
  const storedPreferredUomConversions =
    preferredUomConversions ||
    JSON.parse(localStorage.getItem('preferredUomConversions'));

  // Conversions are fetched only for a stored preferred unit whose
  // conversions are not stored
  const storedPreferredUomId = storedPreferredUom?.id;
  const isPreferredUomConversionsStored = !!storedPreferredUomConversions;
  useEffect(() => {
    if (
      !tenantOrganisationId ||
      !storedPreferredUomId ||
      isPreferredUomConversionsStored
    ) {
      return;
    }
    dispatch(
      getUnitOfMeasurementConversions(
        tenantOrganisationId,
        storedPreferredUomId,
      ),
    );
  }, [
    dispatch,
    tenantOrganisationId,
    storedPreferredUomId,
    isPreferredUomConversionsStored,
  ]);

  const convertQuantityInPreferredUom = (quantity, uom, preferredUom) => {
    const preferredUomConversion =
      storedPreferredUomConversions?.uomConversions.find(
        (uomConversion) => uomConversion.from_uom.sap_code === uom,
      );
    if (!preferredUomConversion || quantity == null) {
      return { quantity, uom };
    }
    const convertedQuantity =
      Number(quantity) * preferredUomConversion.conversion_factor;
    return {
      quantity: Number(convertedQuantity.toFixed(3)),
      uom: preferredUom.sapCode,
    };
  };

  return {
    preferredUom: storedPreferredUom,
    convertQuantityInPreferredUom,
  };
};
