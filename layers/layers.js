var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_DESASIDODADI_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'DESA SIDODADI<br />\
    <img src="styles/legend/DESASIDODADI_1_0.png" /> 0-1km = Tinggi<br />\
    <img src="styles/legend/DESASIDODADI_1_1.png" /> 1-3km = Sedang<br />\
    <img src="styles/legend/DESASIDODADI_1_2.png" /> >3km = Rendah<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DESASIDODADI_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [11712525.270748, -620491.346735, 11717676.713397, -617601.938535]
        })
    });
var format_TITIKPERSEBARAN_2 = new ol.format.GeoJSON();
var features_TITIKPERSEBARAN_2 = format_TITIKPERSEBARAN_2.readFeatures(json_TITIKPERSEBARAN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TITIKPERSEBARAN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TITIKPERSEBARAN_2.addFeatures(features_TITIKPERSEBARAN_2);
var lyr_TITIKPERSEBARAN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TITIKPERSEBARAN_2, 
                style: style_TITIKPERSEBARAN_2,
                popuplayertitle: 'TITIK PERSEBARAN',
                interactive: true,
                title: '<img src="styles/legend/TITIKPERSEBARAN_2.png" /> TITIK PERSEBARAN'
            });
var format_Pemukiman_3 = new ol.format.GeoJSON();
var features_Pemukiman_3 = format_Pemukiman_3.readFeatures(json_Pemukiman_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pemukiman_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pemukiman_3.addFeatures(features_Pemukiman_3);
var lyr_Pemukiman_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pemukiman_3, 
                style: style_Pemukiman_3,
                popuplayertitle: 'Pemukiman',
                interactive: true,
                title: '<img src="styles/legend/Pemukiman_3.png" /> Pemukiman'
            });
var format_Jalan_4 = new ol.format.GeoJSON();
var features_Jalan_4 = format_Jalan_4.readFeatures(json_Jalan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_4.addFeatures(features_Jalan_4);
var lyr_Jalan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_4, 
                style: style_Jalan_4,
                popuplayertitle: 'Jalan',
                interactive: true,
                title: '<img src="styles/legend/Jalan_4.png" /> Jalan'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_DESASIDODADI_1.setVisible(true);lyr_TITIKPERSEBARAN_2.setVisible(true);lyr_Pemukiman_3.setVisible(true);lyr_Jalan_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_DESASIDODADI_1,lyr_TITIKPERSEBARAN_2,lyr_Pemukiman_3,lyr_Jalan_4];
lyr_TITIKPERSEBARAN_2.set('fieldAliases', {'No': 'No', 'Nama Objek': 'Nama Objek', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Keterangan': 'Keterangan', });
lyr_Pemukiman_3.set('fieldAliases', {'NAMAOBJ': 'NAMAOBJ', 'FCODE': 'FCODE', 'KELAS': 'KELAS', 'DESA': 'DESA', 'KECAMATAN': 'KECAMATAN', 'KABUPATEM': 'KABUPATEM', 'PROVINSI': 'PROVINSI', 'LUS_HA': 'LUS_HA', 'SUMBER': 'SUMBER', 'TAHUN': 'TAHUN', 'REMARK': 'REMARK', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Shape_Le_1': 'Shape_Le_1', });
lyr_Jalan_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'FCODE': 'FCODE', 'KELAS': 'KELAS', 'DESA': 'DESA', 'KECAMATAN': 'KECAMATAN', 'KABUPATEN': 'KABUPATEN', 'PROVINSI': 'PROVINSI', 'PANJANG_M': 'PANJANG_M', 'SUMBER': 'SUMBER', 'TAHUN': 'TAHUN', 'REMARK': 'REMARK', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Le_2': 'Shape_Le_2', });
lyr_TITIKPERSEBARAN_2.set('fieldImages', {'No': 'Range', 'Nama Objek': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Keterangan': 'TextEdit', });
lyr_Pemukiman_3.set('fieldImages', {'NAMAOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'KELAS': 'TextEdit', 'DESA': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KABUPATEM': 'TextEdit', 'PROVINSI': 'TextEdit', 'LUS_HA': 'TextEdit', 'SUMBER': 'TextEdit', 'TAHUN': 'TextEdit', 'REMARK': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_Jalan_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'FCODE': 'TextEdit', 'KELAS': 'TextEdit', 'DESA': 'TextEdit', 'KECAMATAN': 'TextEdit', 'KABUPATEN': 'TextEdit', 'PROVINSI': 'TextEdit', 'PANJANG_M': 'TextEdit', 'SUMBER': 'TextEdit', 'TAHUN': 'TextEdit', 'REMARK': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Le_2': 'TextEdit', });
lyr_TITIKPERSEBARAN_2.set('fieldLabels', {'No': 'no label', 'Nama Objek': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Keterangan': 'no label', });
lyr_Pemukiman_3.set('fieldLabels', {'NAMAOBJ': 'no label', 'FCODE': 'no label', 'KELAS': 'no label', 'DESA': 'no label', 'KECAMATAN': 'no label', 'KABUPATEM': 'no label', 'PROVINSI': 'no label', 'LUS_HA': 'no label', 'SUMBER': 'no label', 'TAHUN': 'no label', 'REMARK': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Shape_Le_1': 'no label', });
lyr_Jalan_4.set('fieldLabels', {'OBJECTID': 'no label', 'FCODE': 'no label', 'KELAS': 'no label', 'DESA': 'no label', 'KECAMATAN': 'no label', 'KABUPATEN': 'no label', 'PROVINSI': 'no label', 'PANJANG_M': 'no label', 'SUMBER': 'no label', 'TAHUN': 'no label', 'REMARK': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Le_2': 'no label', });
lyr_Jalan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});