import ExtensionAPI from "sap/fe/templates/ObjectPage/ExtensionAPI";
import ControllerExtension from "sap/ui/core/mvc/ControllerExtension";
import FioriElementsUtil from "hcm/fio/lib/commons1/util/FioriElementsUtil";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";
import Util from "hcm/fio/myexternalorganization2/util/PersInfoUtil";
import Context from "sap/ui/model/Context";
import ODataMetaModel from "sap/ui/model/odata/v4/ODataMetaModel";

/**
 * @namespace hcm.fio.myexternalorganization2.ext.controller
 * @controller
 * 
 */
export default class ObjectPageExtension extends ControllerExtension<ExtensionAPI> {
	private oMetaModel: ODataMetaModel;
	private bConcurrentEmploymentIntialized = false;

	static readonly overrides = {
		onInit: function (this: ObjectPageExtension) {

			if (!this.bConcurrentEmploymentIntialized) {
				FioriElementsUtil.initializeConcurrentEmployment({ workAgreementChangedCallback: this.onPersonnelAssignmentSelected.bind(this) });
				this.bConcurrentEmploymentIntialized = true;
			}
			let oConcurrentEmploymentButton = this.getView().byId("fe::CustomAction::concurrentEmploymentButton");
			if ((oConcurrentEmploymentButton !== undefined) && (oConcurrentEmploymentButton !== null)) {
				/* The concurrentEmploymentButton is only available on the overview objectpages
				   -> prevent a dump on detail objectpages */
				FioriElementsUtil.initializeConcurrentEmploymentButton(oConcurrentEmploymentButton);
			}
		},
		routing: {
			onAfterBinding: function (oContext: Context) {
				FioriElementsUtil.setConcurrentEmploymentSelectedWorkAgreementId(oContext.getPath().split('\'')[1]);
			}
		},
		onExit: function (this: ObjectPageExtension) {
			this.bConcurrentEmploymentIntialized = false;
		}
	};

	onConcurrentEmploymentButtonPress(): void {
		FioriElementsUtil.openConcurrentEmploymentDialog();
	}

	onPersonnelAssignmentSelected(personnelAssignment: string): void {
		let oModel = this.base.getExtensionAPI().getModel() as ODataModel;
		this.oMetaModel = oModel.getMetaModel();
		let oView = this.getView();
		oView.setBusy(true);

		//read MOLGA/VersionID
		var oFilter = Util.buildFilter(personnelAssignment);
		if (!oModel) {
			throw new Error("ODataModel is not available.");
		}
		var oList = oModel.bindList("/Root", undefined, [], oFilter);
		oList.requestContexts(0, 1).then((aContexts) => {

			let oAssignmentContext = aContexts[0];
			let oNavigationProperties = Util.getNavigationProperties(oAssignmentContext, this.oMetaModel);

			oView.setBusy(false);

			var oRouting = this.base.getExtensionAPI().getRouting();
			if (oNavigationProperties.navigationKey) {
				oRouting.navigateToRoute(oNavigationProperties.navigationTarget, { "key": oNavigationProperties.navigationKey }).then(() => { }).catch(() => { });
			} else {
				throw new Error("Navigation key is undefined.");
			}
		}).catch(() => { });
	}
}



