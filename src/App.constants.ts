export const NATIONAL_PARKS_URL= 'https://services5.arcgis.com/MlVmhMj8KWOAX1Ru/arcgis/rest/services/National_Parks_Geo/FeatureServer'

export const DC_TREES_URL = 'https://services5.arcgis.com/MlVmhMj8KWOAX1Ru/arcgis/rest/services/DC_Trees/FeatureServer'
export const DC_RENDERER = {
  type: "simple",
  symbol: {
    type: "simple-marker",
    size: 6,
    color: "green",
    outline: {
      color: "white",
      width: 0.5,
    },
  },
};

export const DC_FEATURE_REDUCTION = {
  type: "cluster",
  clusterMinSize: 16.5,
  // defines the label within each cluster
  labelingInfo: [
    {
      deconflictionStrategy: "none",
      labelExpressionInfo: {
        expression: "Text($feature.cluster_count, '#,###')",
      },
      symbol: {
        type: "text",
        color: "white",
        font: {
          family: "Noto Sans",
          size: "12px",
        },
      },
      labelPlacement: "center-center",
    },
  ],
  // information to display when the user clicks a cluster
  popupTemplate: {
    title: "Cluster Summary",
    content: "This cluster represents <b>{cluster_count}</b> features.",
    fieldInfos: [
      {
        fieldName: "cluster_count",
        format: {
          places: 0,
          digitSeparator: true,
        },
      },
    ],
  },
};
