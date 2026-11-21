var wms_layers = [];

var format_happiness_0 = new ol.format.GeoJSON();
var features_happiness_0 = format_happiness_0.readFeatures(json_happiness_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_happiness_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_happiness_0.addFeatures(features_happiness_0);
var lyr_happiness_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_happiness_0, 
                style: style_happiness_0,
                popuplayertitle: 'happiness',
                interactive: true,
    title: 'happiness<br />\
    <img src="styles/legend/happiness_0_0.png" /> 0.02 - 0.21<br />\
    <img src="styles/legend/happiness_0_1.png" /> 0.21 - 0.41<br />\
    <img src="styles/legend/happiness_0_2.png" /> 0.41 - 0.61<br />\
    <img src="styles/legend/happiness_0_3.png" /> 0.61 - 0.8<br />\
    <img src="styles/legend/happiness_0_4.png" /> 0.8 - 1<br />\
    <img src="styles/legend/happiness_0_5.png" /> 1 - 1.2<br />\
    <img src="styles/legend/happiness_0_6.png" /> 1.2 - 1.39<br />\
    <img src="styles/legend/happiness_0_7.png" /> 1.39 - 1.59<br />\
    <img src="styles/legend/happiness_0_8.png" /> 1.59 - 1.79<br />\
    <img src="styles/legend/happiness_0_9.png" /> 1.79 - 1.98<br />\
    <img src="styles/legend/happiness_0_10.png" /> 1.98 - 2.18<br />\
    <img src="styles/legend/happiness_0_11.png" /> 2.18 - 2.38<br />\
    <img src="styles/legend/happiness_0_12.png" /> 2.38 - 2.57<br />\
    <img src="styles/legend/happiness_0_13.png" /> 2.57 - 2.77<br />\
    <img src="styles/legend/happiness_0_14.png" /> 2.77 - 2.97<br />' });

lyr_happiness_0.setVisible(true);
var layersList = [lyr_happiness_0];
lyr_happiness_0.set('fieldAliases', {'fid': 'fid', 'ID_UC_G0': 'ID_UC_G0', 'GC_UCN_MAI_2025': 'GC_UCN_MAI_2025', 'GC_CNT_GAD_2025': 'GC_CNT_GAD_2025', 'GC_UCA_KM2_2025': 'GC_UCA_KM2_2025', 'GC_DEV_USR_2025': 'GC_DEV_USR_2025', 'GC_POP_TOT_2025': 'GC_POP_TOT_2025', 'GR_SQM_GRN_2025': 'GR_SQM_GRN_2025', 'GR_GRN_POP_2025': 'GR_GRN_POP_2025', 'SC_SEC_LET_2020': 'SC_SEC_LET_2020', 'EM_NOX_TRA_2024': 'EM_NOX_TRA_2024', 'EM_PM2_TRA_2024': 'EM_PM2_TRA_2024', 'GR_GRN_POP_2025_idx': 'GR_GRN_POP_2025_idx', 'GR_GRN_POP_2025_sc': 'GR_GRN_POP_2025_sc', 'SC_SEC_LET_2020_idx': 'SC_SEC_LET_2020_idx', 'SC_SEC_LET_2020_sc': 'SC_SEC_LET_2020_sc', 'EM_PM2_TRA_2024_idx': 'EM_PM2_TRA_2024_idx', 'EM_PM2_TRA_2024_sc': 'EM_PM2_TRA_2024_sc', 'ix_sum': 'ix_sum', 'sc_sum': 'sc_sum', });
lyr_happiness_0.set('fieldImages', {'fid': 'TextEdit', 'ID_UC_G0': 'TextEdit', 'GC_UCN_MAI_2025': 'TextEdit', 'GC_CNT_GAD_2025': 'TextEdit', 'GC_UCA_KM2_2025': 'TextEdit', 'GC_DEV_USR_2025': 'TextEdit', 'GC_POP_TOT_2025': 'TextEdit', 'GR_SQM_GRN_2025': 'TextEdit', 'GR_GRN_POP_2025': 'TextEdit', 'SC_SEC_LET_2020': 'TextEdit', 'EM_NOX_TRA_2024': 'TextEdit', 'EM_PM2_TRA_2024': 'TextEdit', 'GR_GRN_POP_2025_idx': 'TextEdit', 'GR_GRN_POP_2025_sc': 'TextEdit', 'SC_SEC_LET_2020_idx': 'TextEdit', 'SC_SEC_LET_2020_sc': 'TextEdit', 'EM_PM2_TRA_2024_idx': 'TextEdit', 'EM_PM2_TRA_2024_sc': 'TextEdit', 'ix_sum': 'TextEdit', 'sc_sum': 'TextEdit', });
lyr_happiness_0.set('fieldLabels', {'fid': 'hidden field', 'ID_UC_G0': 'hidden field', 'GC_UCN_MAI_2025': 'no label', 'GC_CNT_GAD_2025': 'hidden field', 'GC_UCA_KM2_2025': 'hidden field', 'GC_DEV_USR_2025': 'hidden field', 'GC_POP_TOT_2025': 'hidden field', 'GR_SQM_GRN_2025': 'hidden field', 'GR_GRN_POP_2025': 'hidden field', 'SC_SEC_LET_2020': 'hidden field', 'EM_NOX_TRA_2024': 'hidden field', 'EM_PM2_TRA_2024': 'hidden field', 'GR_GRN_POP_2025_idx': 'hidden field', 'GR_GRN_POP_2025_sc': 'hidden field', 'SC_SEC_LET_2020_idx': 'hidden field', 'SC_SEC_LET_2020_sc': 'hidden field', 'EM_PM2_TRA_2024_idx': 'hidden field', 'EM_PM2_TRA_2024_sc': 'hidden field', 'ix_sum': 'no label', 'sc_sum': 'hidden field', });
lyr_happiness_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});