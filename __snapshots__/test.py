import sys
from collections import defaultdict
from shapely.geometry import Polygon, MultiPolygon
from shapely.ops import unary_union
from svgelements import SVG, Path, Group, Rect, Polygon as SvgPolygon

def get_component_id(element):
    """Walk up the SVG tree to find the parent component ID (e.g., U1, R_CB1, C_VC1)."""
    curr = element
    while curr is not None:
        # Check if the current element or parent has an explicit ID attribute
        if hasattr(curr, 'values') and 'id' in curr.values:
            comp_id = curr.values['id']
            # Filter out generic layer/wrapper IDs if necessary
            if comp_id and not comp_id.startswith(('layer', 'svg', 'group', 'top')):
                return comp_id
        curr = getattr(curr, 'parent', None)
    return getattr(element, 'id', 'unknown')

def extract_component_polygons(svg_path):
    """Parses SVG, applies matrix transforms, and aggregates geometry per component."""
    svg = SVG.parse(svg_path)
    component_geometries = defaultdict(list)

    for elem in svg.elements():
        # Ignore non-shape structural elements
        if isinstance(elem, (Group, SVG)) or not hasattr(elem, 'as_path'):
            continue

        comp_id = get_component_id(elem)
        
        # Convert the element (with all accumulated transforms applied) to a path
        path = elem.as_path()
        
        # Extract path bounding box or vertices
        bbox = path.bbox()
        if bbox is None:
            continue
            
        xmin, ymin, xmax, ymax = bbox
        
        # Ensure valid non-zero dimensions
        if xmax > xmin and ymax > ymin:
            # Create a Shapely polygon for the transformed element
            poly = Polygon([
                (xmin, ymin),
                (xmax, ymin),
                (xmax, ymax),
                (xmin, ymax)
            ])
            if poly.is_valid:
                component_geometries[comp_id].append(poly)

    # Merge individual paths/pads into a single geometry per component
    merged_components = {}
    for comp_id, polys in component_geometries.items():
        if polys:
            merged_components[comp_id] = unary_union(polys)

    return merged_components

def check_overlaps(svg_path):
    print(f"Parsing '{svg_path}' and evaluating transformed geometry...")
    components = extract_component_polygons(svg_path)
    comp_ids = sorted(components.keys())
    
    overlaps = []
    print(f"Analyzed {len(comp_ids)} distinct components/groups.\n")

    for i in range(len(comp_ids)):
        for j in range(i + 1, len(comp_ids)):
            id1, id2 = comp_ids[i], comp_ids[j]
            geom1, geom2 = components[id1], components[id2]

            # Check if component geometries physically intersect
            if geom1.intersects(geom2):
                intersection = geom1.intersection(geom2)
                # Filter out line/point-only boundary touches if needed
                if intersection.area > 1e-4:
                    overlaps.append((id1, id2, intersection.area))

    if not overlaps:
        print("Result: No overlapping components found.")
    else:
        print(f"Found {len(overlaps)} Overlaps:\n" + "-" * 40)
        for c1, c2, area in overlaps:
            print(f" Collision: {c1} <---> {c2} (Overlap Area: {area:.2f} sq units)")

if __name__ == "__main__":
    file_path = sys.argv[1] if len(sys.argv) > 1 else "power-circuit-pcb.snap.xml"
    check_overlaps(file_path)