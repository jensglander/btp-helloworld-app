sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller) => {
    "use strict";

    return Controller.extend("sap.btp.helloworld2ui5.controller.View1", {
        onInit() {
        },
        onPress: function () {
            sap.m.MessageBox.alert("You have been alerted!");
        }
    });
});