from flask import Flask, render_template, request, jsonify
import logging

app = Flask(__name__)

# Configure logging
logging.basicConfig(level=logging.INFO)

def decode_cedula_data(raw_data):
    """
    Decodes the raw data from a Colombian ID barcode.
    The structure is based on the information from:
    https://github.com/Eitol/colombian-cedula-reader
    The field positions are 0-indexed, with an exclusive end.
    """
    try:
        data_bytes = raw_data.encode('latin-1')
        app.logger.info(f"Received {len(data_bytes)} bytes to decode.")

        if len(data_bytes) < 170:
            return {"error": f"Insufficient data length: {len(data_bytes)} bytes. At least 170 bytes are required for basic decoding."}

        # Field specs from repo (start-end) interpreted as 0-indexed, end-exclusive slices
        # afis code: 2-10 -> [2:10]
        afis_code = data_bytes[2:10].decode('latin-1').strip('\x00').strip()
        # finger card: 40-48 -> [40:48]
        finger_card = data_bytes[40:48].decode('latin-1').strip('\x00').strip()
        # document number: 48-58 -> [48:58]
        doc_num = data_bytes[48:58].decode('latin-1').lstrip('0').strip()

        # last name: 58-80 -> [58:80] (length 22)
        last_name = data_bytes[58:80].decode('latin-1').strip('\x00').strip()
        # second last name: 81-104 -> [81:104] (length 23)
        second_last_name = data_bytes[81:104].decode('latin-1').strip('\x00').strip()
        # first name: 104-127 -> [104:127] (length 23)
        first_name = data_bytes[104:127].decode('latin-1').strip('\x00').strip()
        # middle name: 127-150 -> [127:150] (length 23)
        middle_name = data_bytes[127:150].decode('latin-1').strip('\x00').strip()

        # gender: 151-152 -> [151:152] (length 1)
        gender = data_bytes[151:152].decode('latin-1').strip()

        # birthday year: 152-156 -> [152:156]
        birth_year = data_bytes[152:156].decode('latin-1')
        # birthday month: 156-158 -> [156:158]
        birth_month = data_bytes[156:158].decode('latin-1')
        # birthday day: 158-160 -> [158:160]
        birth_day = data_bytes[158:160].decode('latin-1')
        birth_date = f"{birth_day}-{birth_month}-{birth_year}"

        # blood type: 166-168 -> [166:168]
        blood_type = data_bytes[166:168].decode('latin-1').strip('\x00').strip()

        decoded_data = {
            "first_name": first_name,
            "middle_name": middle_name,
            "last_name": last_name,
            "second_last_name": second_last_name,
            "birth_date": birth_date,
            "blood_type": blood_type,
            "gender": gender,
            "document_info": {
                "document_number": doc_num,
                "afis_code": afis_code,
                "finger_card": finger_card,
            }
        }
        app.logger.info(f"Successfully decoded data: {decoded_data}")
        return decoded_data

    except IndexError:
        return {"error": f"Data processing failed. The input data (length {len(data_bytes)}) might be too short or malformed."}
    except Exception as e:
        app.logger.error(f"Error decoding cedula data: {e}")
        return {"error": str(e)}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/decode', methods=['POST'])
def decode():
    data = request.get_json()
    raw_data = data.get('data')

    if not raw_data:
        return jsonify({"error": "No data provided"}), 400

    app.logger.info(f"Received raw data for decoding (first 30 chars): {raw_data[:30]}...")

    decoded_info = decode_cedula_data(raw_data)

    if "error" in decoded_info:
        return jsonify(decoded_info), 400

    return jsonify(decoded_info)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)