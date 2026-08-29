import { Injectable } from '@angular/core';
import { asBlob } from 'html-docx-js-typescript';
import { saveAs } from 'file-saver'
import jsPDF from 'jspdf';

@Injectable({
  providedIn: 'root'
})

export class DownloadService {


  downloadTemplateId: string ;





    docFileDownload(){
        let cvBody = document.getElementById(this.downloadTemplateId).outerHTML;
        let cvContent = document.getElementById(this.downloadTemplateId)

        // doc file download system 
        // const data =  asBlob(cvBody, { orientation: 'portrait', margins: { top: 100, } }).then((data: Blob) =>{
        //    saveAs(data, 'cv.pdf', { autoBom: true });
        // });

        // pdf file download system
        // window.jsPDF = window.jspdf.jsPDF;
        var doc = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });
          
        // Source HTMLElement or a string containing HTML.
        // var elementHTML = document.querySelector("#cv-1").outerHTML;

        doc.setFontSize(130);
        // cvContent.style.zoom = "6"

        const pageWidth = doc.internal.pageSize.getWidth();   // 210 mm
        const pageHeight = doc.internal.pageSize.getHeight(); // 297 mm
        let margin = 5;

        doc.html(cvBody, {
            callback: function(doc) {
                // Save the PDF
                doc.save('cv.pdf');
                // cvContent.style.zoom = ""
            },
            x: margin,
            y: margin,
            width: pageWidth - (margin * 2), //target width in the PDF document
            windowWidth: 900, //html width of your content that you want to make pdf (window width in CSS pixels)
            // windowWidth: cvContent.scrollWidth, //html width of your content that you want to make pdf (window width in CSS pixels)
            // html2canvas: {
            //     scale: 1     // Reduce if text is too large
            // },
        });

         
    }

 




}