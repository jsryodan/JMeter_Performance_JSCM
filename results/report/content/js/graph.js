/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 357.0, "minX": 0.0, "maxY": 1950.0, "series": [{"data": [[0.0, 357.0], [0.1, 487.0], [0.2, 489.0], [0.3, 490.0], [0.4, 490.0], [0.5, 491.0], [0.6, 491.0], [0.7, 491.0], [0.8, 492.0], [0.9, 492.0], [1.0, 492.0], [1.1, 493.0], [1.2, 493.0], [1.3, 493.0], [1.4, 493.0], [1.5, 493.0], [1.6, 494.0], [1.7, 494.0], [1.8, 494.0], [1.9, 494.0], [2.0, 494.0], [2.1, 495.0], [2.2, 495.0], [2.3, 495.0], [2.4, 495.0], [2.5, 495.0], [2.6, 495.0], [2.7, 495.0], [2.8, 495.0], [2.9, 495.0], [3.0, 495.0], [3.1, 496.0], [3.2, 496.0], [3.3, 496.0], [3.4, 496.0], [3.5, 496.0], [3.6, 496.0], [3.7, 496.0], [3.8, 496.0], [3.9, 496.0], [4.0, 496.0], [4.1, 497.0], [4.2, 497.0], [4.3, 497.0], [4.4, 497.0], [4.5, 497.0], [4.6, 497.0], [4.7, 497.0], [4.8, 497.0], [4.9, 497.0], [5.0, 497.0], [5.1, 497.0], [5.2, 497.0], [5.3, 498.0], [5.4, 498.0], [5.5, 498.0], [5.6, 498.0], [5.7, 498.0], [5.8, 498.0], [5.9, 498.0], [6.0, 498.0], [6.1, 498.0], [6.2, 498.0], [6.3, 498.0], [6.4, 498.0], [6.5, 498.0], [6.6, 499.0], [6.7, 499.0], [6.8, 499.0], [6.9, 499.0], [7.0, 499.0], [7.1, 499.0], [7.2, 499.0], [7.3, 499.0], [7.4, 499.0], [7.5, 499.0], [7.6, 499.0], [7.7, 499.0], [7.8, 499.0], [7.9, 499.0], [8.0, 499.0], [8.1, 499.0], [8.2, 500.0], [8.3, 500.0], [8.4, 500.0], [8.5, 500.0], [8.6, 500.0], [8.7, 500.0], [8.8, 500.0], [8.9, 500.0], [9.0, 500.0], [9.1, 500.0], [9.2, 500.0], [9.3, 500.0], [9.4, 500.0], [9.5, 500.0], [9.6, 500.0], [9.7, 500.0], [9.8, 500.0], [9.9, 500.0], [10.0, 500.0], [10.1, 500.0], [10.2, 500.0], [10.3, 500.0], [10.4, 500.0], [10.5, 501.0], [10.6, 501.0], [10.7, 501.0], [10.8, 501.0], [10.9, 501.0], [11.0, 501.0], [11.1, 501.0], [11.2, 501.0], [11.3, 501.0], [11.4, 501.0], [11.5, 501.0], [11.6, 501.0], [11.7, 501.0], [11.8, 501.0], [11.9, 501.0], [12.0, 501.0], [12.1, 501.0], [12.2, 501.0], [12.3, 501.0], [12.4, 501.0], [12.5, 501.0], [12.6, 502.0], [12.7, 502.0], [12.8, 502.0], [12.9, 502.0], [13.0, 502.0], [13.1, 502.0], [13.2, 502.0], [13.3, 502.0], [13.4, 502.0], [13.5, 502.0], [13.6, 502.0], [13.7, 502.0], [13.8, 502.0], [13.9, 502.0], [14.0, 502.0], [14.1, 502.0], [14.2, 502.0], [14.3, 502.0], [14.4, 502.0], [14.5, 502.0], [14.6, 502.0], [14.7, 502.0], [14.8, 502.0], [14.9, 502.0], [15.0, 503.0], [15.1, 503.0], [15.2, 503.0], [15.3, 503.0], [15.4, 503.0], [15.5, 503.0], [15.6, 503.0], [15.7, 503.0], [15.8, 503.0], [15.9, 503.0], [16.0, 503.0], [16.1, 503.0], [16.2, 503.0], [16.3, 503.0], [16.4, 503.0], [16.5, 503.0], [16.6, 503.0], [16.7, 503.0], [16.8, 503.0], [16.9, 503.0], [17.0, 503.0], [17.1, 503.0], [17.2, 503.0], [17.3, 503.0], [17.4, 503.0], [17.5, 503.0], [17.6, 503.0], [17.7, 503.0], [17.8, 503.0], [17.9, 503.0], [18.0, 504.0], [18.1, 504.0], [18.2, 504.0], [18.3, 504.0], [18.4, 504.0], [18.5, 504.0], [18.6, 504.0], [18.7, 504.0], [18.8, 504.0], [18.9, 504.0], [19.0, 504.0], [19.1, 504.0], [19.2, 504.0], [19.3, 504.0], [19.4, 504.0], [19.5, 504.0], [19.6, 504.0], [19.7, 504.0], [19.8, 504.0], [19.9, 504.0], [20.0, 504.0], [20.1, 504.0], [20.2, 504.0], [20.3, 504.0], [20.4, 505.0], [20.5, 505.0], [20.6, 505.0], [20.7, 505.0], [20.8, 505.0], [20.9, 505.0], [21.0, 505.0], [21.1, 505.0], [21.2, 505.0], [21.3, 505.0], [21.4, 505.0], [21.5, 505.0], [21.6, 505.0], [21.7, 505.0], [21.8, 505.0], [21.9, 505.0], [22.0, 505.0], [22.1, 505.0], [22.2, 505.0], [22.3, 505.0], [22.4, 505.0], [22.5, 505.0], [22.6, 505.0], [22.7, 505.0], [22.8, 505.0], [22.9, 505.0], [23.0, 505.0], [23.1, 505.0], [23.2, 505.0], [23.3, 505.0], [23.4, 505.0], [23.5, 505.0], [23.6, 506.0], [23.7, 506.0], [23.8, 506.0], [23.9, 506.0], [24.0, 506.0], [24.1, 506.0], [24.2, 506.0], [24.3, 506.0], [24.4, 506.0], [24.5, 506.0], [24.6, 506.0], [24.7, 506.0], [24.8, 506.0], [24.9, 506.0], [25.0, 506.0], [25.1, 506.0], [25.2, 506.0], [25.3, 506.0], [25.4, 506.0], [25.5, 506.0], [25.6, 506.0], [25.7, 506.0], [25.8, 506.0], [25.9, 506.0], [26.0, 506.0], [26.1, 506.0], [26.2, 506.0], [26.3, 506.0], [26.4, 506.0], [26.5, 506.0], [26.6, 507.0], [26.7, 507.0], [26.8, 507.0], [26.9, 507.0], [27.0, 507.0], [27.1, 507.0], [27.2, 507.0], [27.3, 507.0], [27.4, 507.0], [27.5, 507.0], [27.6, 507.0], [27.7, 507.0], [27.8, 507.0], [27.9, 507.0], [28.0, 507.0], [28.1, 507.0], [28.2, 507.0], [28.3, 507.0], [28.4, 507.0], [28.5, 507.0], [28.6, 507.0], [28.7, 507.0], [28.8, 507.0], [28.9, 507.0], [29.0, 507.0], [29.1, 507.0], [29.2, 507.0], [29.3, 507.0], [29.4, 507.0], [29.5, 507.0], [29.6, 507.0], [29.7, 507.0], [29.8, 508.0], [29.9, 508.0], [30.0, 508.0], [30.1, 508.0], [30.2, 508.0], [30.3, 508.0], [30.4, 508.0], [30.5, 508.0], [30.6, 508.0], [30.7, 508.0], [30.8, 508.0], [30.9, 508.0], [31.0, 508.0], [31.1, 508.0], [31.2, 508.0], [31.3, 508.0], [31.4, 508.0], [31.5, 508.0], [31.6, 508.0], [31.7, 508.0], [31.8, 508.0], [31.9, 508.0], [32.0, 508.0], [32.1, 508.0], [32.2, 508.0], [32.3, 508.0], [32.4, 508.0], [32.5, 508.0], [32.6, 508.0], [32.7, 508.0], [32.8, 508.0], [32.9, 508.0], [33.0, 509.0], [33.1, 509.0], [33.2, 509.0], [33.3, 509.0], [33.4, 509.0], [33.5, 509.0], [33.6, 509.0], [33.7, 509.0], [33.8, 509.0], [33.9, 509.0], [34.0, 509.0], [34.1, 509.0], [34.2, 509.0], [34.3, 509.0], [34.4, 509.0], [34.5, 509.0], [34.6, 509.0], [34.7, 509.0], [34.8, 509.0], [34.9, 509.0], [35.0, 509.0], [35.1, 509.0], [35.2, 509.0], [35.3, 509.0], [35.4, 509.0], [35.5, 509.0], [35.6, 509.0], [35.7, 509.0], [35.8, 509.0], [35.9, 509.0], [36.0, 510.0], [36.1, 510.0], [36.2, 510.0], [36.3, 510.0], [36.4, 510.0], [36.5, 510.0], [36.6, 510.0], [36.7, 510.0], [36.8, 510.0], [36.9, 510.0], [37.0, 510.0], [37.1, 510.0], [37.2, 510.0], [37.3, 510.0], [37.4, 510.0], [37.5, 510.0], [37.6, 510.0], [37.7, 510.0], [37.8, 510.0], [37.9, 510.0], [38.0, 510.0], [38.1, 510.0], [38.2, 510.0], [38.3, 510.0], [38.4, 510.0], [38.5, 510.0], [38.6, 510.0], [38.7, 510.0], [38.8, 510.0], [38.9, 510.0], [39.0, 510.0], [39.1, 510.0], [39.2, 510.0], [39.3, 510.0], [39.4, 510.0], [39.5, 511.0], [39.6, 511.0], [39.7, 511.0], [39.8, 511.0], [39.9, 511.0], [40.0, 511.0], [40.1, 511.0], [40.2, 511.0], [40.3, 511.0], [40.4, 511.0], [40.5, 511.0], [40.6, 511.0], [40.7, 511.0], [40.8, 511.0], [40.9, 511.0], [41.0, 511.0], [41.1, 511.0], [41.2, 511.0], [41.3, 511.0], [41.4, 511.0], [41.5, 511.0], [41.6, 511.0], [41.7, 511.0], [41.8, 511.0], [41.9, 511.0], [42.0, 511.0], [42.1, 511.0], [42.2, 511.0], [42.3, 511.0], [42.4, 511.0], [42.5, 511.0], [42.6, 511.0], [42.7, 512.0], [42.8, 512.0], [42.9, 512.0], [43.0, 512.0], [43.1, 512.0], [43.2, 512.0], [43.3, 512.0], [43.4, 512.0], [43.5, 512.0], [43.6, 512.0], [43.7, 512.0], [43.8, 512.0], [43.9, 512.0], [44.0, 512.0], [44.1, 512.0], [44.2, 512.0], [44.3, 512.0], [44.4, 512.0], [44.5, 512.0], [44.6, 512.0], [44.7, 512.0], [44.8, 512.0], [44.9, 512.0], [45.0, 512.0], [45.1, 512.0], [45.2, 512.0], [45.3, 512.0], [45.4, 512.0], [45.5, 512.0], [45.6, 512.0], [45.7, 512.0], [45.8, 512.0], [45.9, 512.0], [46.0, 513.0], [46.1, 513.0], [46.2, 513.0], [46.3, 513.0], [46.4, 513.0], [46.5, 513.0], [46.6, 513.0], [46.7, 513.0], [46.8, 513.0], [46.9, 513.0], [47.0, 513.0], [47.1, 513.0], [47.2, 513.0], [47.3, 513.0], [47.4, 513.0], [47.5, 513.0], [47.6, 513.0], [47.7, 513.0], [47.8, 513.0], [47.9, 513.0], [48.0, 513.0], [48.1, 513.0], [48.2, 513.0], [48.3, 513.0], [48.4, 513.0], [48.5, 513.0], [48.6, 513.0], [48.7, 513.0], [48.8, 513.0], [48.9, 513.0], [49.0, 513.0], [49.1, 514.0], [49.2, 514.0], [49.3, 514.0], [49.4, 514.0], [49.5, 514.0], [49.6, 514.0], [49.7, 514.0], [49.8, 514.0], [49.9, 514.0], [50.0, 514.0], [50.1, 514.0], [50.2, 514.0], [50.3, 514.0], [50.4, 514.0], [50.5, 514.0], [50.6, 514.0], [50.7, 514.0], [50.8, 514.0], [50.9, 514.0], [51.0, 514.0], [51.1, 514.0], [51.2, 514.0], [51.3, 514.0], [51.4, 514.0], [51.5, 514.0], [51.6, 514.0], [51.7, 514.0], [51.8, 514.0], [51.9, 514.0], [52.0, 514.0], [52.1, 514.0], [52.2, 514.0], [52.3, 515.0], [52.4, 515.0], [52.5, 515.0], [52.6, 515.0], [52.7, 515.0], [52.8, 515.0], [52.9, 515.0], [53.0, 515.0], [53.1, 515.0], [53.2, 515.0], [53.3, 515.0], [53.4, 515.0], [53.5, 515.0], [53.6, 515.0], [53.7, 515.0], [53.8, 515.0], [53.9, 515.0], [54.0, 515.0], [54.1, 515.0], [54.2, 515.0], [54.3, 515.0], [54.4, 515.0], [54.5, 515.0], [54.6, 515.0], [54.7, 515.0], [54.8, 515.0], [54.9, 515.0], [55.0, 515.0], [55.1, 515.0], [55.2, 515.0], [55.3, 516.0], [55.4, 516.0], [55.5, 516.0], [55.6, 516.0], [55.7, 516.0], [55.8, 516.0], [55.9, 516.0], [56.0, 516.0], [56.1, 516.0], [56.2, 516.0], [56.3, 516.0], [56.4, 516.0], [56.5, 516.0], [56.6, 516.0], [56.7, 516.0], [56.8, 516.0], [56.9, 516.0], [57.0, 516.0], [57.1, 516.0], [57.2, 516.0], [57.3, 516.0], [57.4, 516.0], [57.5, 516.0], [57.6, 516.0], [57.7, 516.0], [57.8, 516.0], [57.9, 516.0], [58.0, 516.0], [58.1, 516.0], [58.2, 516.0], [58.3, 516.0], [58.4, 516.0], [58.5, 517.0], [58.6, 517.0], [58.7, 517.0], [58.8, 517.0], [58.9, 517.0], [59.0, 517.0], [59.1, 517.0], [59.2, 517.0], [59.3, 517.0], [59.4, 517.0], [59.5, 517.0], [59.6, 517.0], [59.7, 517.0], [59.8, 517.0], [59.9, 517.0], [60.0, 517.0], [60.1, 517.0], [60.2, 517.0], [60.3, 517.0], [60.4, 517.0], [60.5, 517.0], [60.6, 517.0], [60.7, 517.0], [60.8, 517.0], [60.9, 517.0], [61.0, 517.0], [61.1, 517.0], [61.2, 517.0], [61.3, 517.0], [61.4, 518.0], [61.5, 518.0], [61.6, 518.0], [61.7, 518.0], [61.8, 518.0], [61.9, 518.0], [62.0, 518.0], [62.1, 518.0], [62.2, 518.0], [62.3, 518.0], [62.4, 518.0], [62.5, 518.0], [62.6, 518.0], [62.7, 518.0], [62.8, 518.0], [62.9, 518.0], [63.0, 518.0], [63.1, 518.0], [63.2, 518.0], [63.3, 518.0], [63.4, 518.0], [63.5, 518.0], [63.6, 518.0], [63.7, 518.0], [63.8, 518.0], [63.9, 518.0], [64.0, 518.0], [64.1, 518.0], [64.2, 518.0], [64.3, 518.0], [64.4, 518.0], [64.5, 518.0], [64.6, 518.0], [64.7, 519.0], [64.8, 519.0], [64.9, 519.0], [65.0, 519.0], [65.1, 519.0], [65.2, 519.0], [65.3, 519.0], [65.4, 519.0], [65.5, 519.0], [65.6, 519.0], [65.7, 519.0], [65.8, 519.0], [65.9, 519.0], [66.0, 519.0], [66.1, 519.0], [66.2, 519.0], [66.3, 519.0], [66.4, 519.0], [66.5, 519.0], [66.6, 519.0], [66.7, 519.0], [66.8, 519.0], [66.9, 519.0], [67.0, 519.0], [67.1, 519.0], [67.2, 519.0], [67.3, 519.0], [67.4, 520.0], [67.5, 520.0], [67.6, 520.0], [67.7, 520.0], [67.8, 520.0], [67.9, 520.0], [68.0, 520.0], [68.1, 520.0], [68.2, 520.0], [68.3, 520.0], [68.4, 520.0], [68.5, 520.0], [68.6, 520.0], [68.7, 520.0], [68.8, 520.0], [68.9, 520.0], [69.0, 520.0], [69.1, 520.0], [69.2, 520.0], [69.3, 520.0], [69.4, 520.0], [69.5, 520.0], [69.6, 520.0], [69.7, 520.0], [69.8, 520.0], [69.9, 520.0], [70.0, 520.0], [70.1, 521.0], [70.2, 521.0], [70.3, 521.0], [70.4, 521.0], [70.5, 521.0], [70.6, 521.0], [70.7, 521.0], [70.8, 521.0], [70.9, 521.0], [71.0, 521.0], [71.1, 521.0], [71.2, 521.0], [71.3, 521.0], [71.4, 521.0], [71.5, 521.0], [71.6, 521.0], [71.7, 521.0], [71.8, 521.0], [71.9, 521.0], [72.0, 521.0], [72.1, 521.0], [72.2, 521.0], [72.3, 521.0], [72.4, 522.0], [72.5, 522.0], [72.6, 522.0], [72.7, 522.0], [72.8, 522.0], [72.9, 522.0], [73.0, 522.0], [73.1, 522.0], [73.2, 522.0], [73.3, 522.0], [73.4, 522.0], [73.5, 522.0], [73.6, 522.0], [73.7, 522.0], [73.8, 522.0], [73.9, 522.0], [74.0, 522.0], [74.1, 522.0], [74.2, 522.0], [74.3, 522.0], [74.4, 522.0], [74.5, 522.0], [74.6, 522.0], [74.7, 523.0], [74.8, 523.0], [74.9, 523.0], [75.0, 523.0], [75.1, 523.0], [75.2, 523.0], [75.3, 523.0], [75.4, 523.0], [75.5, 523.0], [75.6, 523.0], [75.7, 523.0], [75.8, 523.0], [75.9, 523.0], [76.0, 523.0], [76.1, 523.0], [76.2, 523.0], [76.3, 523.0], [76.4, 523.0], [76.5, 523.0], [76.6, 523.0], [76.7, 523.0], [76.8, 523.0], [76.9, 524.0], [77.0, 524.0], [77.1, 524.0], [77.2, 524.0], [77.3, 524.0], [77.4, 524.0], [77.5, 524.0], [77.6, 524.0], [77.7, 524.0], [77.8, 524.0], [77.9, 524.0], [78.0, 524.0], [78.1, 524.0], [78.2, 524.0], [78.3, 524.0], [78.4, 524.0], [78.5, 524.0], [78.6, 524.0], [78.7, 524.0], [78.8, 524.0], [78.9, 524.0], [79.0, 525.0], [79.1, 525.0], [79.2, 525.0], [79.3, 525.0], [79.4, 525.0], [79.5, 525.0], [79.6, 525.0], [79.7, 525.0], [79.8, 525.0], [79.9, 525.0], [80.0, 525.0], [80.1, 525.0], [80.2, 525.0], [80.3, 525.0], [80.4, 525.0], [80.5, 525.0], [80.6, 525.0], [80.7, 525.0], [80.8, 525.0], [80.9, 525.0], [81.0, 526.0], [81.1, 526.0], [81.2, 526.0], [81.3, 526.0], [81.4, 526.0], [81.5, 526.0], [81.6, 526.0], [81.7, 526.0], [81.8, 526.0], [81.9, 526.0], [82.0, 526.0], [82.1, 526.0], [82.2, 526.0], [82.3, 526.0], [82.4, 526.0], [82.5, 526.0], [82.6, 527.0], [82.7, 527.0], [82.8, 527.0], [82.9, 527.0], [83.0, 527.0], [83.1, 527.0], [83.2, 527.0], [83.3, 527.0], [83.4, 527.0], [83.5, 527.0], [83.6, 527.0], [83.7, 527.0], [83.8, 527.0], [83.9, 527.0], [84.0, 528.0], [84.1, 528.0], [84.2, 528.0], [84.3, 528.0], [84.4, 528.0], [84.5, 528.0], [84.6, 528.0], [84.7, 528.0], [84.8, 528.0], [84.9, 528.0], [85.0, 528.0], [85.1, 528.0], [85.2, 529.0], [85.3, 529.0], [85.4, 529.0], [85.5, 529.0], [85.6, 529.0], [85.7, 529.0], [85.8, 529.0], [85.9, 529.0], [86.0, 529.0], [86.1, 529.0], [86.2, 529.0], [86.3, 529.0], [86.4, 529.0], [86.5, 530.0], [86.6, 530.0], [86.7, 530.0], [86.8, 530.0], [86.9, 530.0], [87.0, 530.0], [87.1, 530.0], [87.2, 530.0], [87.3, 530.0], [87.4, 530.0], [87.5, 530.0], [87.6, 530.0], [87.7, 531.0], [87.8, 531.0], [87.9, 531.0], [88.0, 531.0], [88.1, 531.0], [88.2, 531.0], [88.3, 531.0], [88.4, 531.0], [88.5, 531.0], [88.6, 531.0], [88.7, 531.0], [88.8, 532.0], [88.9, 532.0], [89.0, 532.0], [89.1, 532.0], [89.2, 532.0], [89.3, 532.0], [89.4, 532.0], [89.5, 532.0], [89.6, 532.0], [89.7, 532.0], [89.8, 533.0], [89.9, 533.0], [90.0, 533.0], [90.1, 533.0], [90.2, 533.0], [90.3, 533.0], [90.4, 533.0], [90.5, 533.0], [90.6, 534.0], [90.7, 534.0], [90.8, 534.0], [90.9, 534.0], [91.0, 534.0], [91.1, 534.0], [91.2, 534.0], [91.3, 534.0], [91.4, 534.0], [91.5, 535.0], [91.6, 535.0], [91.7, 535.0], [91.8, 535.0], [91.9, 535.0], [92.0, 535.0], [92.1, 536.0], [92.2, 536.0], [92.3, 536.0], [92.4, 536.0], [92.5, 536.0], [92.6, 536.0], [92.7, 536.0], [92.8, 536.0], [92.9, 537.0], [93.0, 537.0], [93.1, 537.0], [93.2, 537.0], [93.3, 538.0], [93.4, 538.0], [93.5, 538.0], [93.6, 538.0], [93.7, 538.0], [93.8, 539.0], [93.9, 539.0], [94.0, 539.0], [94.1, 540.0], [94.2, 540.0], [94.3, 541.0], [94.4, 541.0], [94.5, 541.0], [94.6, 542.0], [94.7, 542.0], [94.8, 542.0], [94.9, 543.0], [95.0, 544.0], [95.1, 544.0], [95.2, 544.0], [95.3, 545.0], [95.4, 546.0], [95.5, 546.0], [95.6, 547.0], [95.7, 548.0], [95.8, 548.0], [95.9, 549.0], [96.0, 550.0], [96.1, 551.0], [96.2, 552.0], [96.3, 553.0], [96.4, 554.0], [96.5, 557.0], [96.6, 560.0], [96.7, 561.0], [96.8, 562.0], [96.9, 564.0], [97.0, 566.0], [97.1, 567.0], [97.2, 569.0], [97.3, 571.0], [97.4, 572.0], [97.5, 575.0], [97.6, 580.0], [97.7, 581.0], [97.8, 584.0], [97.9, 589.0], [98.0, 591.0], [98.1, 595.0], [98.2, 599.0], [98.3, 603.0], [98.4, 615.0], [98.5, 630.0], [98.6, 635.0], [98.7, 649.0], [98.8, 686.0], [98.9, 807.0], [99.0, 836.0], [99.1, 855.0], [99.2, 884.0], [99.3, 905.0], [99.4, 972.0], [99.5, 1040.0], [99.6, 1503.0], [99.7, 1533.0], [99.8, 1544.0], [99.9, 1585.0], [100.0, 1950.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 300.0, "maxY": 5621.0, "series": [{"data": [[600.0, 40.0], [700.0, 3.0], [800.0, 24.0], [900.0, 12.0], [1000.0, 3.0], [1100.0, 1.0], [300.0, 6.0], [1200.0, 2.0], [1300.0, 1.0], [1400.0, 1.0], [1500.0, 20.0], [1600.0, 3.0], [400.0, 504.0], [1900.0, 2.0], [500.0, 5621.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1900.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 25.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5566.0, "series": [{"data": [[0.0, 652.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5566.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 25.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 169.02586206896544, "minX": 1.77972468E12, "maxY": 300.0, "series": [{"data": [[1.77972468E12, 222.55118829981708], [1.77972486E12, 300.0], [1.7797248E12, 300.0], [1.77972498E12, 169.02586206896544], [1.77972492E12, 300.0], [1.77972474E12, 300.0]], "isOverall": false, "label": "Thread Group", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77972498E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 490.0, "minX": 1.0, "maxY": 1240.5625, "series": [{"data": [[2.0, 507.0], [3.0, 517.0], [4.0, 513.0], [5.0, 519.0], [6.0, 529.0], [7.0, 512.0], [8.0, 527.0], [9.0, 509.0], [10.0, 518.0], [11.0, 509.0], [12.0, 505.0], [13.0, 490.0], [14.0, 502.0], [15.0, 515.0], [16.0, 524.0], [17.0, 520.0], [18.0, 505.0], [19.0, 516.0], [20.0, 520.0], [21.0, 521.0], [22.0, 510.0], [23.0, 531.0], [24.0, 740.0], [25.0, 534.0], [26.0, 514.5], [27.0, 523.0], [28.0, 509.0], [29.0, 1240.5625], [30.0, 545.6666666666666], [31.0, 526.0], [32.0, 545.0], [33.0, 537.5], [34.0, 744.75], [35.0, 516.0], [36.0, 532.5], [37.0, 531.0], [38.0, 545.1428571428571], [39.0, 550.3333333333334], [40.0, 513.5], [41.0, 520.2], [43.0, 538.0], [42.0, 494.0], [45.0, 532.0], [44.0, 503.0], [46.0, 531.0], [47.0, 502.0], [48.0, 520.6666666666666], [49.0, 511.5], [50.0, 523.0], [51.0, 533.0], [52.0, 523.6666666666666], [53.0, 520.0], [54.0, 537.3333333333334], [55.0, 521.6666666666666], [56.0, 515.0], [57.0, 525.0], [58.0, 522.25], [59.0, 506.0], [60.0, 603.8], [61.0, 520.5], [62.0, 520.0], [63.0, 511.5], [64.0, 516.25], [65.0, 518.4], [66.0, 517.6666666666666], [67.0, 516.25], [68.0, 519.0], [69.0, 515.25], [70.0, 509.3333333333333], [71.0, 516.0], [72.0, 527.0], [73.0, 518.6666666666666], [74.0, 516.4], [75.0, 523.5], [76.0, 514.3333333333334], [77.0, 512.3333333333333], [78.0, 514.0], [79.0, 519.5], [80.0, 515.2], [81.0, 508.5], [82.0, 501.5], [83.0, 506.5], [84.0, 514.5], [85.0, 506.5], [86.0, 521.5], [87.0, 526.0], [88.0, 517.25], [89.0, 508.75], [90.0, 526.6666666666666], [91.0, 514.0], [92.0, 527.3333333333334], [93.0, 514.3333333333334], [94.0, 507.6666666666667], [95.0, 508.0], [96.0, 525.5], [97.0, 505.6666666666667], [98.0, 515.6666666666666], [99.0, 512.75], [100.0, 513.0], [101.0, 511.5], [102.0, 512.2], [103.0, 506.0], [104.0, 503.0], [105.0, 514.25], [106.0, 509.0], [107.0, 511.5], [108.0, 510.3333333333333], [109.0, 517.0], [110.0, 516.0], [111.0, 517.6666666666666], [112.0, 516.0], [113.0, 516.6], [114.0, 517.8], [115.0, 509.3333333333333], [116.0, 507.0], [117.0, 512.0], [118.0, 508.22222222222223], [119.0, 509.6666666666667], [120.0, 505.0], [121.0, 519.0], [122.0, 512.0], [123.0, 510.25], [125.0, 518.25], [127.0, 510.0], [126.0, 516.0], [124.0, 516.0], [128.0, 516.4], [129.0, 518.6666666666666], [130.0, 514.0], [131.0, 505.5], [132.0, 512.75], [133.0, 515.5], [134.0, 510.16666666666663], [135.0, 505.0], [136.0, 510.3333333333333], [137.0, 521.0], [138.0, 525.0], [139.0, 520.0], [140.0, 522.3333333333334], [141.0, 499.3333333333333], [142.0, 509.0], [143.0, 508.25], [144.0, 503.6666666666667], [145.0, 506.5], [146.0, 510.5], [147.0, 514.3333333333334], [148.0, 521.0], [149.0, 512.0], [150.0, 515.5], [151.0, 521.0], [152.0, 510.25], [153.0, 515.75], [154.0, 526.6666666666666], [155.0, 512.5], [156.0, 509.0], [157.0, 521.75], [158.0, 516.5], [159.0, 517.0], [160.0, 525.3333333333334], [161.0, 520.3333333333334], [162.0, 528.0], [163.0, 503.5], [164.0, 521.75], [165.0, 514.6666666666666], [166.0, 519.0], [167.0, 507.3333333333333], [168.0, 517.0], [169.0, 505.0], [170.0, 509.0], [171.0, 510.0], [172.0, 520.25], [173.0, 518.3333333333334], [174.0, 514.0], [175.0, 514.5], [176.0, 517.3333333333334], [177.0, 497.0], [178.0, 519.8], [179.0, 511.0], [180.0, 518.3333333333334], [181.0, 507.3333333333333], [182.0, 516.5], [183.0, 513.2], [184.0, 512.0], [185.0, 522.5], [186.0, 523.6666666666666], [187.0, 502.6666666666667], [188.0, 512.6666666666666], [189.0, 515.0], [190.0, 521.5], [191.0, 767.25], [192.0, 508.6666666666667], [193.0, 504.6666666666667], [194.0, 515.0], [195.0, 513.25], [196.0, 510.0], [197.0, 507.0], [198.0, 831.3333333333334], [199.0, 516.6666666666666], [200.0, 512.6666666666666], [201.0, 505.6666666666667], [202.0, 505.8], [203.0, 505.5], [204.0, 508.0], [205.0, 653.0], [206.0, 518.0], [207.0, 607.8], [208.0, 520.6666666666666], [209.0, 525.5], [210.0, 528.5], [211.0, 523.75], [212.0, 534.5], [213.0, 609.0], [214.0, 519.0], [215.0, 625.4], [216.0, 566.3333333333334], [217.0, 547.0], [218.0, 538.6666666666666], [219.0, 622.2], [220.0, 605.0], [222.0, 550.5], [223.0, 547.0], [224.0, 509.75], [225.0, 517.4], [226.0, 514.3333333333334], [227.0, 523.0], [228.0, 518.0], [229.0, 515.0], [230.0, 521.6666666666666], [231.0, 520.6666666666666], [232.0, 527.2], [233.0, 519.25], [234.0, 508.5], [235.0, 520.6666666666666], [236.0, 522.0], [237.0, 546.75], [238.0, 512.5], [239.0, 512.0], [240.0, 505.0], [241.0, 513.5], [242.0, 510.6666666666667], [243.0, 511.0], [244.0, 518.8], [245.0, 507.6666666666667], [246.0, 516.5], [247.0, 516.25], [249.0, 524.2], [250.0, 509.3333333333333], [251.0, 520.75], [252.0, 516.6666666666666], [253.0, 510.3333333333333], [254.0, 527.0], [255.0, 506.0], [248.0, 514.0], [258.0, 521.3333333333334], [256.0, 523.2], [257.0, 526.0], [259.0, 516.5], [268.0, 517.0], [269.0, 505.5], [270.0, 515.75], [271.0, 521.3333333333334], [260.0, 516.25], [261.0, 514.6666666666666], [262.0, 513.5], [263.0, 511.0], [264.0, 518.5], [265.0, 513.0], [266.0, 515.0], [267.0, 509.3333333333333], [273.0, 511.6666666666667], [272.0, 512.5], [274.0, 517.0], [275.0, 522.0], [276.0, 509.0], [277.0, 510.3333333333333], [278.0, 508.25], [279.0, 510.5], [280.0, 515.25], [286.0, 515.3333333333334], [287.0, 514.4], [284.0, 518.0], [285.0, 510.3333333333333], [281.0, 516.0], [282.0, 527.0], [283.0, 510.6], [289.0, 511.5], [288.0, 503.0], [290.0, 510.8], [291.0, 515.0], [292.0, 506.5], [293.0, 508.5], [294.0, 514.0], [295.0, 509.5], [296.0, 515.2], [300.0, 520.8369381230017], [297.0, 510.5], [298.0, 513.75], [299.0, 513.5714285714286], [1.0, 530.0]], "isOverall": false, "label": "HTTP Request", "isController": false}, {"data": [[279.12734262373795, 523.3203588018583]], "isOverall": false, "label": "HTTP Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 300.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 1373.5333333333333, "minX": 1.77972468E12, "maxY": 18435.466666666667, "series": [{"data": [[1.77972468E12, 16780.05], [1.77972486E12, 18389.516666666666], [1.7797248E12, 18384.466666666667], [1.77972498E12, 5339.05], [1.77972492E12, 18422.183333333334], [1.77972474E12, 18435.466666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.77972468E12, 4317.65], [1.77972486E12, 4732.083333333333], [1.7797248E12, 4732.05], [1.77972498E12, 1373.5333333333333], [1.77972492E12, 4739.916666666667], [1.77972474E12, 4743.866666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77972498E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 512.550748752079, "minX": 1.77972468E12, "maxY": 531.7481234361977, "series": [{"data": [[1.77972468E12, 528.1864716636196], [1.77972486E12, 524.0200166805681], [1.7797248E12, 531.7481234361977], [1.77972498E12, 531.0373563218393], [1.77972492E12, 518.318068276437], [1.77972474E12, 512.550748752079]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77972498E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 512.5357737104816, "minX": 1.77972468E12, "maxY": 531.7322768974154, "series": [{"data": [[1.77972468E12, 528.153564899451], [1.77972486E12, 524.0058381984983], [1.7797248E12, 531.7322768974154], [1.77972498E12, 531.0373563218393], [1.77972492E12, 518.3047460449629], [1.77972474E12, 512.5357737104816]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77972498E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 195.63810316139748, "minX": 1.77972468E12, "maxY": 210.55045871559633, "series": [{"data": [[1.77972468E12, 204.40950639853747], [1.77972486E12, 204.17347789824845], [1.7797248E12, 210.55045871559633], [1.77972498E12, 209.59770114942555], [1.77972492E12, 201.059117402165], [1.77972474E12, 195.63810316139748]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77972498E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 357.0, "minX": 1.77972468E12, "maxY": 1450.0, "series": [{"data": [[1.77972468E12, 1450.0], [1.77972486E12, 976.0], [1.7797248E12, 981.0], [1.77972498E12, 1267.0], [1.77972492E12, 955.0], [1.77972474E12, 827.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.77972468E12, 532.0], [1.77972486E12, 537.3], [1.7797248E12, 533.0], [1.77972498E12, 529.0], [1.77972492E12, 534.0], [1.77972474E12, 527.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.77972468E12, 898.8399999999992], [1.77972486E12, 644.03], [1.7797248E12, 841.3899999999996], [1.77972498E12, 1009.5999999999995], [1.77972492E12, 601.96], [1.77972474E12, 541.97]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.77972468E12, 538.0], [1.77972486E12, 560.0], [1.7797248E12, 544.0], [1.77972498E12, 547.9499999999999], [1.77972492E12, 545.8999999999999], [1.77972474E12, 532.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.77972468E12, 359.0], [1.77972486E12, 490.0], [1.7797248E12, 357.0], [1.77972498E12, 490.0], [1.77972492E12, 377.0], [1.77972474E12, 487.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.77972468E12, 514.0], [1.77972486E12, 516.0], [1.7797248E12, 513.0], [1.77972498E12, 514.0], [1.77972492E12, 515.0], [1.77972474E12, 512.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77972498E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 511.0, "minX": 7.0, "maxY": 1584.0, "series": [{"data": [[32.0, 518.0], [33.0, 512.0], [34.0, 517.0], [36.0, 511.0], [38.0, 517.0], [39.0, 516.0], [13.0, 514.0], [14.0, 555.0], [16.0, 516.5], [17.0, 512.0], [18.0, 513.0], [19.0, 513.0], [20.0, 513.0], [21.0, 513.0], [22.0, 521.0], [23.0, 515.0], [24.0, 513.0], [26.0, 514.0], [28.0, 529.0], [7.0, 517.0], [30.0, 519.5], [31.0, 516.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[23.0, 1546.5], [24.0, 1518.0], [26.0, 1568.0], [28.0, 1584.0], [30.0, 1527.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 39.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 511.0, "minX": 7.0, "maxY": 1584.0, "series": [{"data": [[32.0, 518.0], [33.0, 512.0], [34.0, 517.0], [36.0, 511.0], [38.0, 517.0], [39.0, 516.0], [13.0, 514.0], [14.0, 555.0], [16.0, 516.5], [17.0, 512.0], [18.0, 513.0], [19.0, 513.0], [20.0, 513.0], [21.0, 513.0], [22.0, 521.0], [23.0, 515.0], [24.0, 513.0], [26.0, 514.0], [28.0, 529.0], [7.0, 517.0], [30.0, 519.5], [31.0, 515.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[23.0, 1546.0], [24.0, 1518.0], [26.0, 1568.0], [28.0, 1584.0], [30.0, 1527.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 39.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 5.683333333333334, "minX": 1.77972468E12, "maxY": 20.0, "series": [{"data": [[1.77972468E12, 18.366666666666667], [1.77972486E12, 20.0], [1.7797248E12, 20.0], [1.77972498E12, 5.683333333333334], [1.77972492E12, 20.0], [1.77972474E12, 20.0]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77972498E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 5.8, "minX": 1.77972468E12, "maxY": 20.033333333333335, "series": [{"data": [[1.77972468E12, 18.233333333333334], [1.77972486E12, 19.983333333333334], [1.7797248E12, 19.983333333333334], [1.77972498E12, 5.8], [1.77972492E12, 20.016666666666666], [1.77972474E12, 20.033333333333335]], "isOverall": false, "label": "201", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77972498E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.03333333333333333, "minX": 1.77972468E12, "maxY": 20.033333333333335, "series": [{"data": [[1.77972468E12, 18.116666666666667], [1.77972486E12, 19.933333333333334], [1.7797248E12, 19.766666666666666], [1.77972498E12, 5.766666666666667], [1.77972492E12, 20.016666666666666], [1.77972474E12, 20.033333333333335]], "isOverall": false, "label": "HTTP Request-success", "isController": false}, {"data": [[1.77972468E12, 0.11666666666666667], [1.77972486E12, 0.05], [1.7797248E12, 0.21666666666666667], [1.77972498E12, 0.03333333333333333]], "isOverall": false, "label": "HTTP Request-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77972498E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.03333333333333333, "minX": 1.77972468E12, "maxY": 20.033333333333335, "series": [{"data": [[1.77972468E12, 18.116666666666667], [1.77972486E12, 19.933333333333334], [1.7797248E12, 19.766666666666666], [1.77972498E12, 5.766666666666667], [1.77972492E12, 20.016666666666666], [1.77972474E12, 20.033333333333335]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.77972468E12, 0.11666666666666667], [1.77972486E12, 0.05], [1.7797248E12, 0.21666666666666667], [1.77972498E12, 0.03333333333333333]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77972498E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

