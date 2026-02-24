import BaseComponent from "sap/fe/core/AppComponent";
import CommonModelManager from "hcm/fio/lib/commons1/util/CommonModelManager";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";
import Context from "sap/ui/model/odata/v4/Context";
import Util from "hcm/fio/myexternalorganization2/util/PersInfoUtil";

/**
 * @namespace hcm.fio.myexternalorganization2
 */
export default class Component extends BaseComponent {

	public static metadata = {
		manifest: "json"
	};

    /**
     * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
     * @public
     * @override
     */
	public init(): void {
        super.init();
        let oModel: ODataModel = this.getModel() as ODataModel;
        if (oModel) {
            CommonModelManager.setModel(oModel);
        }
    }

    public initializeFeatureToggles(): Promise<void> {

        return new Promise((resolve): void => {
            let sAssignment: string = "";
            const oModel = this.getModel() as ODataModel;
            interface ComponentData {
                startupParameters: {
                    HCMPersonnelNumber: string
                }
            }
            const oComponentData = this.getComponentData() as ComponentData | undefined;

            // Get URL Parameters 
            if (oComponentData !== undefined) {
                var startupParameters = oComponentData.startupParameters;
                if (startupParameters !== undefined) {
                    if (startupParameters.HCMPersonnelNumber) {
                        sAssignment = startupParameters.HCMPersonnelNumber[0];
                    }
                }
            }
            let oRouterHashChanger = this.getRouter().getHashChanger();
            if ((oRouterHashChanger.getHash() === undefined) || (oRouterHashChanger.getHash() === "")) {
                var oFilter = Util.buildFilter(sAssignment);
                var oList = oModel.bindList("/Root", undefined, [], oFilter);
                oList.requestContexts(0, 1).then((aContexts) => {

                    let oAssignmentContext: Context = aContexts[0];
                    let oNavigationProperties = Util.getNavigationProperties(oAssignmentContext, oModel.getMetaModel());

                    let oRouter = this.getRouter();
                    var bReplace = true;
                    oRouter.navTo(oNavigationProperties.navigationTarget, {
                        key: oNavigationProperties.navigationKey ? oNavigationProperties.navigationKey : ""
                    }, {}, bReplace);
                    resolve();
                }).catch(() => { });

            } else {
                resolve();
            }
        });
    }
}