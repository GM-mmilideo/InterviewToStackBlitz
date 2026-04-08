// Individual imports for each Map, Chart and Calcite component
import "@arcgis/map-components/components/arcgis-expand";
import "@arcgis/map-components/components/arcgis-legend";
import "@arcgis/map-components/components/arcgis-map";
import "@arcgis/map-components/components/arcgis-search";
import "@arcgis/map-components/components/arcgis-zoom";
import "@arcgis/charts-components/components/arcgis-chart";
import "@esri/calcite-components/components/calcite-shell";
import "@esri/calcite-components/components/calcite-shell-panel";
import "@esri/calcite-components/components/calcite-navigation";
import "@esri/calcite-components/components/calcite-navigation-logo";

// Import modules and types from the SDK's core API
import Point from "@arcgis/core/geometry/Point.js";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer";
import type WebMap from "@arcgis/core/WebMap";
import { NATIONAL_PARKS_URL } from "./App.constants";
import PopupTemplate from "@arcgis/core/PopupTemplate";


export function App(): React.JSX.Element {
  const handleViewReady = (event: CustomEvent): void => {
    const view = event.target as HTMLArcgisMapElement;

    // Use metadata from the Web Map to populate the header
    const map = view.map as WebMap;

    const nationalParksLayer = new FeatureLayer({
      // URL to the service
      url: NATIONAL_PARKS_URL,
      popupEnabled: true,
      popupTemplate: new PopupTemplate(),
      outFields: ['*']
    });


    map.add(nationalParksLayer);

    // Goto DC
    const washingtonDCPoint = new Point({
      x: -8575010.59,
      y: 4707358.58,
      spatialReference: { wkid: 3857 },
    });

    view.goTo(washingtonDCPoint);
    view.scale = 100000;
  };

  return (
    // The Shell component is used as a layout for this template
    <calcite-shell content-behind>
      <calcite-navigation slot="header">
        {/* Heading and description dynamically populated */}
        <calcite-navigation-logo
          heading={"Washington DC Map"}
          description={"A map of trees and national parks in Washington DC"}
          heading-level="1"
          slot="logo"
        ></calcite-navigation-logo>
      </calcite-navigation>

      <calcite-shell-panel slot="panel-start" resizable>
        <div> Your Components here</div>
      </calcite-shell-panel>

      <arcgis-map
        // itemId={"319e164c6f6e48f8820bca5ba7a9baf6"}
        basemap={"gray"}
        zoom={3}
        onarcgisViewReadyChange={handleViewReady}
      >
        <arcgis-zoom slot="top-left" />
        <arcgis-search slot="top-right" />
        <arcgis-expand slot="bottom-left">
          <arcgis-legend></arcgis-legend>
        </arcgis-expand>
      </arcgis-map>
      <calcite-panel heading="Content" slot=""></calcite-panel>
    </calcite-shell>
  );
}
