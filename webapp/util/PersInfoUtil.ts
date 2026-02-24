import ODataMetaModel from "sap/ui/model/odata/v4/ODataMetaModel";
import Context from "sap/ui/model/odata/v4/Context";
import Filter from "sap/ui/model/Filter";
import FilterOperator from "sap/ui/model/FilterOperator";

/**
 * @namespace hcm.fio.myexternalorganization2
 * 
 */
/**
 * Collection of utility functions to
 * - determine the correct entity corresponding to the version id
 * - read the assignment (default or version id specific)
 * - build navigation properties
 * @param {typeof sap.ui.base.Object} UI5Object
 * @param {typeof sap.ui.model.Filter} Filter
 * @param {typeof sap.ui.model.FilterOperator} FilterOperator
 */

// Define the NavigationProperties interface
interface NavigationProperties {
    navigationKey: string | undefined;
    navigationTarget: string;
}

export default class PersInfoUtil {

    /**   
     * @param   {ODataMetaModel} oMetaModel The OData meta model used to retrieve entity information.
     * @param   {string} sMolga The MOLGA (country grouping) used as a fallback if the version id is not found.
     * @param   {string} sVersionId The version id used to determine the root entity name.
     * @returns {string} The name of the root entity.
     * @description
     * This function returns the root entity name based on the version id.
     * If the version id is not found, it falls back to the MOLGA entity.
     * If neither is found, it defaults to "/Root99".
     */
    static getRootEntityName(oMetaModel: ODataMetaModel, sMolga: string, sVersionId: string): string {

        var sEntityName = "/".concat("Root").concat(sVersionId);
        var oEntity: unknown = oMetaModel.getObject(sEntityName);
        if (oEntity === undefined || oEntity === null) {
            if (sVersionId !== sMolga) {
                // fallback on MOLGA    
                sEntityName = "/".concat("Root").concat(sMolga);
                oEntity = oMetaModel.getObject(sEntityName);
                if (oEntity === undefined || oEntity === null) {
                    sEntityName = "/Root99";
                }
            } else {
                sEntityName = "/Root99";
            }
        }
        return sEntityName;
    };

    /**
     * @param   {Context} oAssignmentContext The assignment context containing personnel and version information.
     * @param   {ODataMetaModel} oMetaModel The OData meta model used to retrieve entity information.
     * @returns {NavigationProperties} The navigation properties including navigationKey and navigationTarget.
     * @description
     * This function returns the navigation properties for the assignment context.
     * It constructs the navigation key and target based on the assignment context.
     * The navigation key is based on the HCMPersonnelNumber.
     * The navigation target is constructed using the entity name.
     */
    static getNavigationProperties(oAssignmentContext: Context, oMetaModel: ODataMetaModel): NavigationProperties {

        var oNavigationProperties = { navigationKey: "", navigationTarget: "" };
        var sAssignment: string = oAssignmentContext.getProperty("HCMPersonnelNumber") as string;
        var sVersionId: string = oAssignmentContext.getProperty("HCMInfoTypeVersion") as string;
        var sMolga: string = oAssignmentContext.getProperty("HCMCountryRegionGrouping") as string;
        var sEntityName = this.getRootEntityName(oMetaModel, sMolga, sVersionId);

        //oNavigationProperties.navigationKey = oModel.getKeyPredicate(sEntityName, { HCMPersonnelNumber: sAssignment, IsActiveEntity: true });
        oNavigationProperties.navigationKey = sAssignment;
        oNavigationProperties.navigationTarget = sEntityName.substring(1).concat("ObjectPage");

        return oNavigationProperties;
    };

    /**
     * Builds a filter based on the assignment.
     * @param   {string} sAssignment The assignment identifier used to filter personnel numbers. If not provided, defaults to the main person work agreement.
     * @returns {Filter} The constructed filter object for the assignment or main person work agreement.
     * @description
     * This function builds a filter based on the assignment.
     * If the assignment is not provided, it defaults to the main person work agreement.
     */
    static buildFilter(sAssignment: string): Filter {
        var oFilter;
        if (sAssignment && sAssignment !== "") {
            // navigation to versionid dependent root for current assignment
            oFilter = new Filter({
                filters: [
                    new Filter({
                        path: "HCMPersonnelNumber",
                        operator: FilterOperator.EQ,
                        value1: sAssignment
                    })
                ],
                and: false
            });
        } else {
            //navigation to versionid dependent root for default assignment
            oFilter = new Filter({
                filters: [
                    new Filter({
                        path: "HCMIsMainPersonWorkAgreement",
                        operator: FilterOperator.EQ,
                        value1: true
                    })
                ],
                and: false
            });
        }
        return oFilter;
    }
}